package handlers

import (
	"encoding/json"
	"fullstack/db"
	"fullstack/models"
	"log"
	"net/http"
)

func GetFilms(w http.ResponseWriter, r *http.Request) {
	query := `select 
	f.film_id, 
	f.title, 
	f.is_serial, 
	coalesce(f.description, ''),
	t.trailer_id, 
	t.path,
	fc.film_card_id,
	fc.film_id,
	fc.path,
	fc.is_horizontal,
	l.logo_id,
	l.path
	from films f
	left join trailers t on t.trailer_id = f.trailer_id
	left join film_cadrs fc on fc.film_id = f.film_id
	left join logos_films lf on lf.film_id = f.film_id;
	`
	rows, err := db.DB.Query(query)
	if err != nil {
		log.Panicln("error")
		return
	}
	defer rows.Close()
	var films []models.Film
	for rows.Next() {
		var f models.Film
		var t models.Trailer
		var fc models.FilmCadr
		var l models.Logo

		var trailerID *int
		var trailerPath *string
		var cardID *int
		var cardFilmID *int
		var cardPath *string
		var cardIsHorizontal *bool
		var logoID *int
		var logoPath *string

		err := rows.Scan(
			&f.ID, &f.Title, &f.IsSerial, &f.Description,
			&trailerID, &trailerPath,
			&cardID, &cardFilmID, &cardPath, &cardIsHorizontal,
			&logoID, &logoPath,
		)
		if err != nil {
			log.Println("error", err)
			continue
		}
		films = append(films, f)
		if trailerID != nil {
			t.ID = *trailerID
			t.Path = *trailerPath
			f.Trailer = &t
		}
		if cardID != nil {
			fc.ID = *cardID
			fc.FilmID = *cardFilmID
			fc.Path = *cardPath
			fc.IsHorizontal = *cardIsHorizontal
			f.Card = &fc
		}
		if logoID != nil {
			l.ID = *logoID
			l.Path = *logoPath
			f.Logo = &l
		}
	}
	w.Header().Set("Content-Type", "applicaton/json")
	json.NewEncoder(w).Encode(films)
}
