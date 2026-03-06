package handlers

import (
	"github.com/VennDev/SimpleAuthS/internal/database"
	"github.com/VennDev/SimpleAuthS/internal/domain/user"
	"github.com/gofiber/fiber/v3"
)

func GetProfile(c fiber.Ctx) error {
	uid := c.Locals("uid").(string)

	db, err := database.NewSQLiteConnection()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database connection failed"})
	}

	userData, err := user.NewRepository(db).FindByID(uid)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database query failed"})
	}

	return c.JSON(fiber.Map{
		"message": "Fetch successfully!",
		"user_data": fiber.Map{
			"uid":  userData.ID,
			"name": userData.Name,
			"role": userData.Role,
		},
	})
}

func UpdateProfile(c fiber.Ctx) error {
	uid := c.Locals("uid").(string)
	name := c.FormValue("name")

	if name == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Name is required"})
	}

	db, err := database.NewSQLiteConnection()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database connection failed"})
	}

	repo := user.NewRepository(db)

	if err := repo.UpdateName(uid, name); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to update profile"})
	}

	userData, err := repo.FindByID(uid)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Database query failed"})
	}

	return c.JSON(fiber.Map{
		"message": "Profile updated successfully!",
		"user_data": fiber.Map{
			"uid":  userData.ID,
			"name": userData.Name,
			"role": userData.Role,
		},
	})
}
