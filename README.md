# MovieApp

A React single-page app for browsing movies. It loads popular movies from The Movie Database (TMDB) API, lets you search by title, and keeps a favorites list in the browser.

## What works

- **Home page:** loads popular movies from TMDB into a poster grid, with loading and error messages.
- **Search:** search movies by title.
- **Favorites:** toggle a heart on any movie card. Favorites are saved in `localStorage` and shown on a separate Favorites page.
- **Routing:** two routes (Home and Favorites) with React Router.

## Limits

- No genre filter, trending list, movie detail page or user accounts.
- Favorites live only in the current browser.
- No tests.

## Stack

React 19, Vite, React Router, plain CSS. Movie data comes from the TMDB API.

## Structure

```text
MovieApp/
└── frontend/
    └── src/
        ├── components/   # MovieCard, NavBar
        ├── contexts/     # MovieContext (favorites state)
        ├── pages/        # Home, Favorites
        ├── services/     # TMDB API calls
        └── css/
```

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Author

Wajdi, [@wajdi0mk](https://github.com/wajdi0mk)
