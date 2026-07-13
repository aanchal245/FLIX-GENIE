# FlixGenie

## Introduction

FlixGenie is a beginner-friendly movie browsing web app built with React. It lets users sign in, discover popular movies and TV shows, watch trailers, and get AI-powered movie recommendations.

The app is designed to work as a frontend web application that uses external services instead of a custom backend server.

## Features

- Login and signup using Firebase authentication
- Browse movie categories: Now Playing, Upcoming, Popular, Top Rated, TV Shows
- View movie details and watch embedded YouTube trailers
- AI-powered movie search using GROQ-based chat completion
- Language-aware UI labels for English, Hindi, and Kannada
- Offline-friendly behavior with fallback mock data when API keys are missing
- State management using Redux Toolkit and persisted user login
- Tailwind CSS styling for a responsive interface

## Tech Stack

- React
- React Router DOM
- Redux Toolkit
- Redux Persist
- Tailwind CSS
- Firebase Authentication
- TMDB API (The Movie Database)
- GROQ SDK for AI chat
- Create React App

## Folder Structure

- `public/` - Static HTML, icons, and manifest for deployment
- `src/` - Main source code for the app
  - `components/` - Visual UI pieces like login, header, movie list, details
  - `hooks/` - Custom hooks for fetching movie data and trailers
  - `utils/` - Shared helpers, state slices, API configuration, auth wrappers
- `assets/` - Static media and images
- `build/` - Generated production files after `npm run build`

## How It Works

1. User opens the site.
2. The app loads React inside `public/index.html`.
3. `src/index.js` renders `App`.
4. `App` wraps the app with Redux and persistence.
5. `Body` sets up routes for login, browse, and movie details.
6. On login, Firebase or mock auth handles user sign-in.
7. When browsing, custom hooks fetch movie lists from TMDB.
8. Selecting a movie loads details and trailer data.
9. GPT search sends a prompt to GROQ, then fetches matching TMDB results.

## Installation Steps

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create `.env` from the example and add keys:

```bash
copy .env.example .env
```

5. Add your API keys in `.env`:

```env
REACT_APP_FIREBASE_KEY=your_firebase_api_key
REACT_APP_GROQ_API_KEY=your_groq_api_key
REACT_APP_TMDB_KEY=your_tmdb_bearer_token
```

## Run Instructions

Start the app locally:

```bash
npm start
```

Build for production:

```bash
npm run build
```

## Notes

- If `REACT_APP_FIREBASE_KEY` is missing, the app uses a mock authentication flow.
- If `REACT_APP_TMDB_KEY` is missing, the app uses simple mock movie data.
- If `REACT_APP_GROQ_API_KEY` is missing, GPT search is disabled.

## Future Improvements

- Add a real backend server or API proxy for better security
- Use real user profile pictures from Firebase
- Add loading spinners for network requests
- Improve error handling for API failures
- Add mobile-specific layout improvements
- Add search filtering and sorting for movies

## Interview Summary

- This is a React SPA (Single Page Application).
- It uses external APIs instead of a custom backend.
- Redux stores app state like user login and movie lists.
- Firebase handles login, and TMDB supplies movie data.
- GROQ SDK powers AI-style movie recommendations.

> Tip: In interviews, explain that the app is mainly frontend code with data from external services and no custom server code.
