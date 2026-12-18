package db

import (
	"context"
	"fmt"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

type Store struct {
	Client      *mongo.Client
	Database    *mongo.Database
	Places      *mongo.Collection
	Reviews     *mongo.Collection
	Articles    *mongo.Collection
	Submissions *mongo.Collection
}

func Connect(ctx context.Context, uri, dbName string) (*Store, error) {
	clientOpts := options.Client().
		ApplyURI(uri).
		SetConnectTimeout(15 * time.Second).
		SetServerSelectionTimeout(15 * time.Second)

	client, err := mongo.Connect(clientOpts)
	if err != nil {
		return nil, fmt.Errorf("mongo connect: %w", err)
	}

	pingCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	if err := client.Ping(pingCtx, nil); err != nil {
		return nil, fmt.Errorf("mongo ping: %w", err)
	}

	database := client.Database(dbName)
	store := &Store{
		Client:      client,
		Database:    database,
		Places:      database.Collection("places"),
		Reviews:     database.Collection("reviews"),
		Articles:    database.Collection("articles"),
		Submissions: database.Collection("submissions"),
	}

	if err := store.ensureIndexes(ctx); err != nil {
		return nil, err
	}

	return store, nil
}

func (s *Store) ensureIndexes(ctx context.Context) error {
	idxCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	_, err := s.Places.Indexes().CreateMany(idxCtx, []mongo.IndexModel{
		{
			Keys:    bson.D{{Key: "slug", Value: 1}},
			Options: options.Index().SetUnique(true),
		},
		{
			Keys: bson.D{{Key: "category", Value: 1}, {Key: "rank", Value: 1}},
		},
	})
	if err != nil {
		return fmt.Errorf("places indexes: %w", err)
	}

	_, err = s.Articles.Indexes().CreateOne(idxCtx, mongo.IndexModel{
		Keys:    bson.D{{Key: "slug", Value: 1}},
		Options: options.Index().SetUnique(true),
	})
	if err != nil {
		return fmt.Errorf("articles indexes: %w", err)
	}

	_, err = s.Reviews.Indexes().CreateOne(idxCtx, mongo.IndexModel{
		Keys: bson.D{{Key: "placeSlug", Value: 1}, {Key: "createdAt", Value: -1}},
	})
	if err != nil {
		return fmt.Errorf("reviews indexes: %w", err)
	}

	return nil
}
