package user

import (
	"database/sql"

	repos "github.com/VennDev/SimpleAuthS/internal/repository"
	"github.com/google/uuid"
)

type Repository interface {
	Create(u *User) error
	FindByID(id string) (*User, error)
	FindByEmail(email string) (*User, error)
	UpdateName(id string, name string) error
}

type repository struct {
	db *sql.DB
}

func NewRepository(db *sql.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(u *User) error {
	id := uuid.New().String()
	role := repos.UserRoleName
	_, err := r.db.Exec(
		"INSERT INTO users(id, name, email, password, role) VALUES (?, ?, ?, ?, ?)",
		id, u.Name, u.Email, u.Password, role,
	)
	if err != nil {
		return err
	}

	u.ID = id
	u.Role = role
	return nil
}

func (r *repository) FindByID(id string) (*User, error) {
	row := r.db.QueryRow(
		"SELECT * FROM users WHERE id = ?",
		id,
	)

	var u User
	err := row.Scan(&u.ID, &u.Name, &u.Email, &u.Password, &u.Role)
	if err != nil {
		return nil, err
	}

	return &u, nil
}

func (r *repository) FindByEmail(email string) (*User, error) {
	row := r.db.QueryRow(
		"SELECT * FROM users WHERE email = ?",
		email,
	)

	var u User
	err := row.Scan(&u.ID, &u.Name, &u.Email, &u.Password, &u.Role)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	return &u, nil
}

func (r *repository) UpdateName(id string, name string) error {
	_, err := r.db.Exec(
		"UPDATE users SET name = ? WHERE id = ?",
		name, id,
	)
	return err
}
