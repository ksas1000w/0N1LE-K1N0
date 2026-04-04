package main

import (
	"fullstack/route"
	"log"
	"net/http"
)

func main() {
	route.SetupRouter()
	log.Println("Сервер запущен на :8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
