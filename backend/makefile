APP_NAME=backend_app
CMD_PATH=./cmd/server
BUILD_DIR=build

.PHONY: run build clean test fmt tidy

run:
	go run $(CMD_PATH)

build:
	mkdir -p $(BUILD_DIR)
	go build -o $(BUILD_DIR)/$(APP_NAME) $(CMD_PATH)

clean:
	rm -rf $(BUILD_DIR)

test:
	go test ./...

fmt:
	go fmt ./...

tidy:
	go mod tidy
