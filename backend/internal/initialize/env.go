package initialize

import (
	"log"

	"github.com/joho/godotenv"
)

func InitializeEnv() {
	err := godotenv.Load()
	if err != nil {
		log.Println("Warning: .env file not found, using environment variables")
	}
}
