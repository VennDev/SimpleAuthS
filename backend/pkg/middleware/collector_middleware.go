package middleware

import (
	"github.com/gofiber/fiber/v3"
	"github.com/golang-jwt/jwt/v5"
)

func Collector() fiber.Handler {
	return func(c fiber.Ctx) error {
		token := c.Locals("token").(*jwt.Token)

		claims := token.Claims.(jwt.MapClaims)

		uid := string(claims["id"].(string))

		c.Locals("uid", uid)

		return c.Next()
	}
}
