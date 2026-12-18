package handlers

import (
	"context"
	"encoding/json"
	"math"
	"net/http"
	"strconv"
	"strings"
	"time"

	"binhthuanvivu-api/internal/db"
	"binhthuanvivu-api/internal/models"

	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

type API struct {
	Store *db.Store
}

func NewAPI(store *db.Store) *API {
	return &API{Store: store}
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

func (a *API) Health(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	if err := a.Store.Client.Ping(ctx, nil); err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]any{
			"status": "error",
			"db":     "disconnected",
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"status": "ok",
		"db":     a.Store.Database.Name(),
		"time":   time.Now().UTC().Format(time.RFC3339),
	})
}

func (a *API) Home(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	allPlaces, err := a.findPlaces(ctx, bson.D{}, options.Find().SetSort(bson.D{{Key: "rank", Value: 1}, {Key: "rating", Value: -1}}))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load places")
		return
	}

	var featured, foods, cafes, gyms, landmarks, hotels []models.Place
	for _, p := range allPlaces {
		if p.Featured {
			featured = append(featured, p)
		}
		switch p.Category {
		case "an-uong":
			foods = append(foods, p)
		case "ca-phe":
			cafes = append(cafes, p)
		case "phong-tap":
			gyms = append(gyms, p)
		case "tham-quan":
			landmarks = append(landmarks, p)
		case "khach-san":
			hotels = append(hotels, p)
		}
	}

	revCursor, err := a.Store.Reviews.Find(ctx, bson.D{{Key: "featured", Value: true}}, options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}}).SetLimit(6))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load reviews")
		return
	}
	var reviews []models.Review
	if err := revCursor.All(ctx, &reviews); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to decode reviews")
		return
	}

	artCursor, err := a.Store.Articles.Find(ctx, bson.D{}, options.Find().SetSort(bson.D{{Key: "publishedAt", Value: -1}}).SetLimit(3))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load articles")
		return
	}
	var articles []models.Article
	if err := artCursor.All(ctx, &articles); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to decode articles")
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"stats": map[string]int{
			"totalPlaces": len(allPlaces),
			"foods":       len(foods),
			"cafes":       len(cafes),
			"hotels":      len(hotels),
			"gyms":        len(gyms),
			"landmarks":   len(landmarks),
		},
		"featured":  featured,
		"foods":     foods,
		"cafes":     cafes,
		"gyms":      gyms,
		"landmarks": landmarks,
		"hotels":    hotels,
		"reviews":   reviews,
		"articles":  articles,
	})
}

func (a *API) ListPlaces(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	q := r.URL.Query()
	filter := bson.D{}

	if cat := strings.TrimSpace(q.Get("category")); cat != "" && cat != "all" {
		filter = append(filter, bson.E{Key: "category", Value: cat})
	}
	if sub := strings.TrimSpace(q.Get("subcategory")); sub != "" && sub != "all" {
		filter = append(filter, bson.E{Key: "subcategory", Value: sub})
	}
	if spec := strings.TrimSpace(q.Get("specialty")); spec != "" {
		filter = append(filter, bson.E{Key: "specialty", Value: bson.Regex{Pattern: spec, Options: "i"}})
	}
	if district := strings.TrimSpace(q.Get("district")); district != "" && district != "all" {
		filter = append(filter, bson.E{Key: "district", Value: bson.Regex{Pattern: district, Options: "i"}})
	}
	if q.Get("featured") == "true" {
		filter = append(filter, bson.E{Key: "featured", Value: true})
	}
	if search := strings.TrimSpace(q.Get("q")); search != "" {
		regex := bson.Regex{Pattern: search, Options: "i"}
		filter = append(filter, bson.E{Key: "$or", Value: bson.A{
			bson.D{{Key: "name", Value: regex}},
			bson.D{{Key: "tagline", Value: regex}},
			bson.D{{Key: "description", Value: regex}},
			bson.D{{Key: "address", Value: regex}},
			bson.D{{Key: "district", Value: regex}},
			bson.D{{Key: "specialty", Value: regex}},
		}})
	}

	sortDoc := bson.D{{Key: "rank", Value: 1}, {Key: "rating", Value: -1}}
	switch q.Get("sort") {
	case "rating":
		sortDoc = bson.D{{Key: "rating", Value: -1}, {Key: "reviewCount", Value: -1}}
	case "newest":
		sortDoc = bson.D{{Key: "createdAt", Value: -1}}
	case "reviews":
		sortDoc = bson.D{{Key: "reviewCount", Value: -1}}
	}

	findOpts := options.Find().SetSort(sortDoc)
	if limitStr := q.Get("limit"); limitStr != "" {
		if n, err := strconv.ParseInt(limitStr, 10, 64); err == nil && n > 0 && n <= 100 {
			findOpts.SetLimit(n)
		}
	}

	places, err := a.findPlaces(ctx, filter, findOpts)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to query places")
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"total":  len(places),
		"places": places,
	})
}

func (a *API) GetPlace(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	slug := strings.TrimSpace(r.PathValue("slug"))
	if slug == "" {
		writeError(w, http.StatusBadRequest, "missing slug")
		return
	}

	var place models.Place
	err := a.Store.Places.FindOne(ctx, bson.D{{Key: "slug", Value: slug}}).Decode(&place)
	if err == mongo.ErrNoDocuments {
		writeError(w, http.StatusNotFound, "place not found")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load place")
		return
	}

	revCursor, err := a.Store.Reviews.Find(ctx, bson.D{{Key: "placeSlug", Value: slug}}, options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}}))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load reviews")
		return
	}
	var reviews []models.Review
	if err := revCursor.All(ctx, &reviews); err != nil {
		reviews = []models.Review{}
	}
	if reviews == nil {
		reviews = []models.Review{}
	}

	related, err := a.findPlaces(
		ctx,
		bson.D{{Key: "category", Value: place.Category}, {Key: "slug", Value: bson.D{{Key: "$ne", Value: slug}}}},
		options.Find().SetSort(bson.D{{Key: "rank", Value: 1}}).SetLimit(4),
	)
	if err != nil {
		related = []models.Place{}
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"place":   place,
		"reviews": reviews,
		"related": related,
	})
}

type createReviewRequest struct {
	Author  string `json:"author"`
	Role    string `json:"role"`
	Rating  int    `json:"rating"`
	Comment string `json:"comment"`
}

func (a *API) CreateReview(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	slug := strings.TrimSpace(r.PathValue("slug"))
	var place models.Place
	if err := a.Store.Places.FindOne(ctx, bson.D{{Key: "slug", Value: slug}}).Decode(&place); err != nil {
		writeError(w, http.StatusNotFound, "place not found")
		return
	}

	var req createReviewRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, "invalid json body")
		return
	}

	req.Author = strings.TrimSpace(req.Author)
	req.Comment = strings.TrimSpace(req.Comment)
	req.Role = strings.TrimSpace(req.Role)
	if req.Author == "" || req.Comment == "" || req.Rating < 1 || req.Rating > 5 {
		writeError(w, http.StatusBadRequest, "author, comment, and rating (1-5) are required")
		return
	}
	if req.Role == "" {
		req.Role = "Du khách"
	}

	review := models.Review{
		PlaceSlug: place.Slug,
		PlaceName: place.Name,
		Category:  place.Category,
		Author:    req.Author,
		Role:      req.Role,
		Rating:    req.Rating,
		Comment:   req.Comment,
		Verified:  false,
		Featured:  false,
		CreatedAt: time.Now().UTC(),
	}

	res, err := a.Store.Reviews.InsertOne(ctx, review)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to save review")
		return
	}
	if oid, ok := res.InsertedID.(bson.ObjectID); ok {
		review.ID = oid
	}

	newCount := place.ReviewCount + 1
	newRating := ((place.Rating * float64(place.ReviewCount)) + float64(req.Rating)) / float64(newCount)
	newRating = math.Round(newRating*10) / 10

	_, _ = a.Store.Places.UpdateOne(ctx, bson.D{{Key: "slug", Value: slug}}, bson.D{
		{Key: "$set", Value: bson.D{
			{Key: "rating", Value: newRating},
			{Key: "reviewCount", Value: newCount},
		}},
	})

	writeJSON(w, http.StatusCreated, map[string]any{
		"review":      review,
		"rating":      newRating,
		"reviewCount": newCount,
	})
}

func (a *API) ListArticles(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	cursor, err := a.Store.Articles.Find(ctx, bson.D{}, options.Find().SetSort(bson.D{{Key: "publishedAt", Value: -1}}))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load articles")
		return
	}
	var articles []models.Article
	if err := cursor.All(ctx, &articles); err != nil {
		writeError(w, http.StatusInternalServerError, "failed to decode articles")
		return
	}
	if articles == nil {
		articles = []models.Article{}
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"total":    len(articles),
		"articles": articles,
	})
}

func (a *API) GetArticle(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	slug := strings.TrimSpace(r.PathValue("slug"))
	var article models.Article
	err := a.Store.Articles.FindOne(ctx, bson.D{{Key: "slug", Value: slug}}).Decode(&article)
	if err == mongo.ErrNoDocuments {
		writeError(w, http.StatusNotFound, "article not found")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load article")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"article": article})
}

func (a *API) CreateSubmission(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	var sub models.Submission
	if err := json.NewDecoder(r.Body).Decode(&sub); err != nil {
		writeError(w, http.StatusBadRequest, "invalid json body")
		return
	}

	sub.Name = strings.TrimSpace(sub.Name)
	sub.Category = strings.TrimSpace(sub.Category)
	sub.Address = strings.TrimSpace(sub.Address)
	sub.Description = strings.TrimSpace(sub.Description)
	if sub.Name == "" || sub.Category == "" || sub.Address == "" {
		writeError(w, http.StatusBadRequest, "name, category, and address are required")
		return
	}

	sub.Status = "pending"
	sub.CreatedAt = time.Now().UTC()

	res, err := a.Store.Submissions.InsertOne(ctx, sub)
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to save submission")
		return
	}
	if oid, ok := res.InsertedID.(bson.ObjectID); ok {
		sub.ID = oid
	}

	writeJSON(w, http.StatusCreated, map[string]any{
		"message":    "Đã tiếp nhận đề xuất địa điểm thành công!",
		"submission": sub,
	})
}

func (a *API) ListSubmissions(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	cursor, err := a.Store.Submissions.Find(ctx, bson.D{}, options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}}).SetLimit(50))
	if err != nil {
		writeError(w, http.StatusInternalServerError, "failed to load submissions")
		return
	}
	var list []models.Submission
	if err := cursor.All(ctx, &list); err != nil {
		list = []models.Submission{}
	}
	if list == nil {
		list = []models.Submission{}
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"total":       len(list),
		"submissions": list,
	})
}

func (a *API) findPlaces(ctx context.Context, filter bson.D, opts *options.FindOptionsBuilder) ([]models.Place, error) {
	cursor, err := a.Store.Places.Find(ctx, filter, opts)
	if err != nil {
		return nil, err
	}
	var places []models.Place
	if err := cursor.All(ctx, &places); err != nil {
		return nil, err
	}
	if places == nil {
		places = []models.Place{}
	}
	return places, nil
}
