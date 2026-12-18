package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port       string
	MongoURI   string
	MongoDB    string
	CORSOrigin string
}

func Load() Config {
	_ = godotenv.Load()

	port := getEnv("PORT", "8081")
	mongoURI := os.Getenv("MONGODB_URI")
	if mongoURI == "" {
		log.Fatal("MONGODB_URI environment variable is required (set it in backend/.env)")
	}
	mongoDB := getEnv("MONGODB_DB", "BinhTuanVivu")
	corsOrigin := getEnv("CORS_ORIGIN", "http://localhost:3000")

	return Config{
		Port:       port,
		MongoURI:   mongoURI,
		MongoDB:    mongoDB,
		CORSOrigin: corsOrigin,
	}
}

func getEnv(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}
