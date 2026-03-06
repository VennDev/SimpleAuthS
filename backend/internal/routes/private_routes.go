package routes

import (
	"github.com/VennDev/SimpleAuthS/internal/handlers"
	"github.com/VennDev/SimpleAuthS/pkg/middleware"
	"github.com/gofiber/fiber/v3"
)

func PrivateRoutes(app *fiber.App) {
	route := app.Group("/api/v2", middleware.JWTProtected(), middleware.Collector())
	route.Get("/health", handlers.HealthCheck)
	route.Get("/profile", handlers.GetProfile)
	route.Put("/profile", handlers.UpdateProfile)
}
