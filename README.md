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

You need a free TMDB API key (https://www.themoviedb.org/settings/api).

```bash
cd frontend
cp .env.example .env     # then edit .env and set VITE_TMDB_API_KEY
npm install
npm run dev
```

`.env` is git-ignored, so your key is not committed. If the key is missing, the Home page shows a message telling you to set `VITE_TMDB_API_KEY`. Restart the dev server after changing `.env`.

### About the API key

Vite inlines `VITE_*` variables into the JavaScript bundle. A key used by browser code stays visible to anyone who visits a deployed site (browser dev tools, network tab). Keeping it out of git only keeps it out of the repository. Hiding it completely would need a small server-side proxy that holds the key and forwards requests; this project does not include one.

## Author

Wajdi, [@wajdi0mk](https://github.com/wajdi0mk)
