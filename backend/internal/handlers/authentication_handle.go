package handlers

import (
	"log"
	"time"

	"github.com/VennDev/SimpleAuthS/internal/database"
	"github.com/VennDev/SimpleAuthS/internal/domain/user"
	"github.com/VennDev/SimpleAuthS/pkg/utils"
	"github.com/gofiber/fiber/v3"
	"github.com/golang-jwt/jwt/v5"
)

func Register(c fiber.Ctx) error {
	username := c.FormValue("username")
	email := c.FormValue("email")
	password := c.FormValue("password")

	db, err := database.NewSQLiteConnection()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database connection failed"})
	}

	hasFound, err := user.NewRepository(db).FindByEmail(email)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database query failed"})
	}

	if hasFound != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Email already exists"})
	}

	hashPassword, err := utils.GeneratePassword(password)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Password hashing failed"})
	}

	newUser := &user.User{
		Name:     username,
		Email:    email,
		Password: hashPassword,
	}

	if err := user.NewRepository(db).Create(newUser); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to create user"})
	}

	return c.JSON(fiber.Map{"message": "User registered successfully"})
}

func Login(c fiber.Ctx) error {
	email := c.FormValue("email")
	password := c.FormValue("password")

	db, err := database.NewSQLiteConnection()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database connection failed"})
	}

	result, err := user.NewRepository(db).FindByEmail(email)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database query failed"})
	}

	if result == nil || !utils.ComparePasswords(result.Password, password) {
		time.Sleep(500 * time.Microsecond)
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"error": "Invalid email or password"})
	}

	credentials, err := utils.GetCredentialsByRole(result.Role)
	if err != nil {
		log.Println(err)
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to get credentials"})
	}

	tokens, err := utils.GenerateNewTokens(result.ID, credentials)
	if err != nil {
		log.Println(err)
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to generate tokens"})
	}

	c.Cookie(&fiber.Cookie{
		Name:     "refresh_token",
		Value:    tokens.Refresh,
		HTTPOnly: true,
		Secure:   true,
		SameSite: "Strict",
		Path:     "/api/v1/refresh",
	})

	return c.JSON(fiber.Map{
		"message":      "Login successful",
		"access_token": tokens.Access,
	})
}

func Logout(c fiber.Ctx) error {
	c.Cookie(&fiber.Cookie{
		Name:     "refresh_token",
		Value:    "",
		Expires:  time.Now().Add(-time.Hour),
		HTTPOnly: true,
		Path:     "/",
	})

	return c.JSON(fiber.Map{
		"message": "Logged out successfully",
	})
}

func Refresh(c fiber.Ctx) error {
	refresh := c.Cookies("refresh_token")

	token, err := jwt.Parse(refresh, func(token *jwt.Token) (interface{}, error) {
		return []byte("secret"), nil
	})

	if err != nil || !token.Valid {
		return c.SendStatus(401)
	}

	claims := token.Claims.(jwt.MapClaims)

	uid := string(claims["id"].(string))

	credRaw := claims["credentials"].(map[string]interface{})

	credentials := []string{}

	for key := range credRaw {
		credentials = append(credentials, key)
	}

	access, _ := utils.GenerateNewTokens(uid, credentials)

	return c.JSON(fiber.Map{
		"access_token": access,
	})
}
