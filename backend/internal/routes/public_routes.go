package routes

import (
	"github.com/VennDev/SimpleAuthS/internal/handlers"
	"github.com/gofiber/fiber/v3"
)

func PublicRoutes(app *fiber.App) {
	route := app.Group("/api/v1")
	route.Get("/health", handlers.HealthCheck)
	route.Post("/register", handlers.Register)
	route.Post("/login", handlers.Login)
	route.Post("/logout", handlers.Logout)
	route.Post("/refresh", handlers.Refresh)
}
