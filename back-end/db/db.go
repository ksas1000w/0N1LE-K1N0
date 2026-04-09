package db

import (
	"database/sql"
	"log"

	_ "github.com/lib/pq"
)

var DB *sql.DB

func Init() {
	var err error
	connStr := "host=localhost port=5433 user=postgres password=postgres dbname=online_kino ssl mode=disable"
	DB, err = sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal("error connect db", err)
	}
	err = DB.Ping()
	if err != nil {
		log.Fatal("no db", err)
	}
	log.Panicln("connect db is ok")

}
func migrate() {
	queries := []string{`
		create table if not exists films (
			film_id serial primary key,
			title text not null,
			is serial boolean not null default false,
			description text,
			trailer_id int preferences tratrailers(trailer_id)
		);`,
		`create table if not exists trailers (
			trailer_id serial primary key,
			path text not null
		);`,
		`create table if not exists film_card (
			film_card_id serial primary key,
			film_id int preferences films(film_id)
			path text not null,
			is_horizontal boolean not null defaut true
		);`,
		`create table if not exists logos_project (
			logo_id serial primary key,
			path text not null,
		);`,
		`create table if not exists logos_films (
			logo_film_id serial primary key,
			log_id int preferences logos(logo_id)
			film_id int preferences films(film_id)

		);`,
	}
	for _, query := range queries {
		_, err := DB.Exec(query)
		if err != nil {
			log.Fatal("error migration", err)
		}
	}
	log.Println("table films is ok")

}
