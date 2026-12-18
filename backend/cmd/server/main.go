package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"binhthuanvivu-api/internal/config"
	"binhthuanvivu-api/internal/db"
	"binhthuanvivu-api/internal/handlers"
	"binhthuanvivu-api/internal/seed"
)

func corsMiddleware(origin string, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		reqOrigin := r.Header.Get("Origin")
		if reqOrigin != "" && (reqOrigin == origin || origin == "*") {
			w.Header().Set("Access-Control-Allow-Origin", reqOrigin)
		} else if origin != "" {
			w.Header().Set("Access-Control-Allow-Origin", origin)
		}
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func loggingMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r)
		log.Printf("%s %s (%s)", r.Method, r.URL.RequestURI(), time.Since(start).Round(time.Millisecond))
	})
}

func main() {
	cfg := config.Load()

	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()

	store, err := db.Connect(ctx, cfg.MongoURI, cfg.MongoDB)
	if err != nil {
		log.Fatalf("failed to connect MongoDB: %v", err)
	}
	defer func() {
		shutdownCtx, c := context.WithTimeout(context.Background(), 5*time.Second)
		defer c()
		_ = store.Client.Disconnect(shutdownCtx)
	}()

	if err := seed.Run(ctx, store); err != nil {
		log.Fatalf("failed to seed database: %v", err)
	}

	api := handlers.NewAPI(store)
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/health", api.Health)
	mux.HandleFunc("GET /api/home", api.Home)
	mux.HandleFunc("GET /api/places", api.ListPlaces)
	mux.HandleFunc("GET /api/places/{slug}", api.GetPlace)
	mux.HandleFunc("POST /api/places/{slug}/reviews", api.CreateReview)
	mux.HandleFunc("GET /api/articles", api.ListArticles)
	mux.HandleFunc("GET /api/articles/{slug}", api.GetArticle)
	mux.HandleFunc("POST /api/submissions", api.CreateSubmission)
	mux.HandleFunc("GET /api/submissions", api.ListSubmissions)

	server := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      loggingMiddleware(corsMiddleware(cfg.CORSOrigin, mux)),
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
	}

	go func() {
		log.Printf("BinhThuanVivu Go API listening on http://localhost:%s (DB: %s)", cfg.Port, cfg.MongoDB)
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server error: %v", err)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)
	<-stop

	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer shutdownCancel()
	_ = server.Shutdown(shutdownCtx)
}
