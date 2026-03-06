package main

import (
	"os"

	"github.com/VennDev/SimpleAuthS/internal/initialize"
	"github.com/VennDev/SimpleAuthS/internal/routes"
	"github.com/VennDev/SimpleAuthS/pkg/configs"
	"github.com/VennDev/SimpleAuthS/pkg/middleware"
	"github.com/VennDev/SimpleAuthS/pkg/utils"
	"github.com/gofiber/fiber/v3"
)

func main() {
	initialize.InitializeEnv()
	initialize.InitializeDatabase()

	config := configs.FiberConfig()

	app := fiber.New(config)

	// Set up middlewares.
	middleware.FiberMiddleware(app)

	// Set up routes.
	routes.PublicRoutes(app)
	routes.PrivateRoutes(app)

	// Start server (with or without graceful shutdown).
	if os.Getenv("STAGE_STATUS") == "dev" {
		utils.StartServer(app)
	} else {
		utils.StartServerWithGracefulShutdown(app)
	}
}
