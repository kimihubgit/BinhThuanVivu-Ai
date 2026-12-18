package models

import (
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type MenuItem struct {
	Name  string `bson:"name" json:"name"`
	Price string `bson:"price" json:"price"`
	Note  string `bson:"note,omitempty" json:"note,omitempty"`
}

type Place struct {
	ID          bson.ObjectID `bson:"_id,omitempty" json:"id"`
	Slug        string        `bson:"slug" json:"slug"`
	Name        string        `bson:"name" json:"name"`
	Category    string        `bson:"category" json:"category"`       // an-uong | ca-phe | khach-san | phong-tap | tham-quan
	Subcategory string        `bson:"subcategory" json:"subcategory"` // e.g., rooftop, san-vuon, phong-cach-au, view-bien, specialty, gym, yoga, resort, dac-san
	Specialty   string        `bson:"specialty,omitempty" json:"specialty,omitempty"`
	Tagline     string        `bson:"tagline" json:"tagline"`
	Description string        `bson:"description" json:"description"`
	Highlights  []string      `bson:"highlights" json:"highlights"`
	Address     string        `bson:"address" json:"address"`
	District    string        `bson:"district" json:"district"`
	Phone       string        `bson:"phone" json:"phone"`
	Hours       string        `bson:"hours" json:"hours"`
	PriceRange  string        `bson:"priceRange" json:"priceRange"`
	Rating      float64       `bson:"rating" json:"rating"`
	ReviewCount int           `bson:"reviewCount" json:"reviewCount"`
	Featured    bool          `bson:"featured" json:"featured"`
	Rank        int           `bson:"rank" json:"rank"`
	CoverImage  string        `bson:"coverImage" json:"coverImage"`
	Gallery     []string      `bson:"gallery" json:"gallery"`
	Amenities   []string      `bson:"amenities" json:"amenities"`
	MenuItems   []MenuItem    `bson:"menuItems,omitempty" json:"menuItems,omitempty"`
	Lat         float64       `bson:"lat" json:"lat"`
	Lng         float64       `bson:"lng" json:"lng"`
	CreatedAt   time.Time     `bson:"createdAt" json:"createdAt"`
}

type Review struct {
	ID        bson.ObjectID `bson:"_id,omitempty" json:"id"`
	PlaceSlug string        `bson:"placeSlug" json:"placeSlug"`
	PlaceName string        `bson:"placeName" json:"placeName"`
	Category  string        `bson:"category" json:"category"`
	Author    string        `bson:"author" json:"author"`
	Role      string        `bson:"role" json:"role"`
	Rating    int           `bson:"rating" json:"rating"`
	Comment   string        `bson:"comment" json:"comment"`
	Verified  bool          `bson:"verified" json:"verified"`
	Featured  bool          `bson:"featured" json:"featured"`
	CreatedAt time.Time     `bson:"createdAt" json:"createdAt"`
}

type Article struct {
	ID          bson.ObjectID `bson:"_id,omitempty" json:"id"`
	Slug        string        `bson:"slug" json:"slug"`
	Title       string        `bson:"title" json:"title"`
	Excerpt     string        `bson:"excerpt" json:"excerpt"`
	Content     []string      `bson:"content" json:"content"`
	Category    string        `bson:"category" json:"category"`
	CoverImage  string        `bson:"coverImage" json:"coverImage"`
	Author      string        `bson:"author" json:"author"`
	ReadTime    string        `bson:"readTime" json:"readTime"`
	PublishedAt time.Time     `bson:"publishedAt" json:"publishedAt"`
}

type Submission struct {
	ID             bson.ObjectID `bson:"_id,omitempty" json:"id"`
	Name           string        `bson:"name" json:"name"`
	Category       string        `bson:"category" json:"category"`
	District       string        `bson:"district" json:"district"`
	Address        string        `bson:"address" json:"address"`
	Phone          string        `bson:"phone" json:"phone"`
	PriceRange     string        `bson:"priceRange" json:"priceRange"`
	Hours          string        `bson:"hours" json:"hours"`
	Description    string        `bson:"description" json:"description"`
	SubmitterName  string        `bson:"submitterName" json:"submitterName"`
	SubmitterEmail string        `bson:"submitterEmail" json:"submitterEmail"`
	Status         string        `bson:"status" json:"status"`
	CreatedAt      time.Time     `bson:"createdAt" json:"createdAt"`
}
