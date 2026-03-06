// Package initialize is responsible for setting up the database
// connection and creating necessary tables for the application.
package initialize

import (
	"fmt"

	"github.com/VennDev/SimpleAuthS/internal/database"
	_ "github.com/mattn/go-sqlite3"
)

func InitializeDatabase() {
	db, err := database.NewSQLiteConnection()
	if err != nil {
		fmt.Printf("Error connecting to database: %v\n", err)
		return
	}
	defer db.Close()

	if err := database.Migrate(db); err != nil {
		fmt.Printf("Error migrating database: %v\n", err)
		return
	}
}
