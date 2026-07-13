# FlixGenie - Full Project Explanation

## Project Overview

FlixGenie is a movie discovery web application. It is built as a frontend React project that fetches movie data from external APIs and uses Firebase for authentication.

The app does not include a custom backend service in this repository. Instead, it runs entirely in the browser and talks directly to remote services like TMDB, Firebase Auth, and GROQ.

## Project Domain

- Domain: Web App
- Subdomain: Movie Recommendation / Entertainment / AI-powered search
- Frontend only: yes
- Backend in repo: no custom backend code
- Database: not used for custom storage; Firebase is used only for authentication

## Languages and Frameworks

- JavaScript
- React
- Tailwind CSS
- Redux Toolkit
- React Router DOM
//- Firebase
- GROQ SDK

## Tools Used

- Create React App
- NPM
- Tailwind CSS
- Firebase Hosting (configured)
- React Router for navigation
- Redux Persist for saving user login state

## Architecture Summary

The app is structured as a client-side React application.

```
Browser
  ├─ index.html
  ├─ index.js
  ├─ App.js
  ├─ Body.js (routes)
  │   ├─ Login
  │   ├─ Browse
  │   │   ├─ MainContainer
  │   │   └─ SecondaryContainer
  │   └─ MovieDetails
  ├─ Redux store
  ├─ utils helpers
  ├─ custom hooks
  └─ external APIs
```

## Data Flow

1. User opens the site.
2. React loads and renders `App`.
3. `Body` decides which screen to show based on the current URL.
4. If the user is on `/`, the app shows the login page.
5. If the user is on `/browse`, the app shows movie categories.
6. Custom hooks fetch movie lists from TMDB and save them in Redux.
7. When a movie is clicked, the app navigates to `/movie/:id`.
8. The `MovieDetails` page fetches detailed movie information and trailers.
9. If the user opens GPT search, the app sends a prompt to GROQ and uses the returned movie names to call TMDB again.

## Root Files and Folders

### `package.json`
- Contains project metadata, dependencies, and scripts.
- `dependencies` include React, Firebase, Redux, Tailwind, TMDB support.
- `scripts` provide commands: `start`, `build`, `test`, `eject`.
- Purpose: control how the app is installed and run.

### `README.md`
- The project documentation file.
- Purpose: explain what the app does and how to run it.

### `.gitignore`
- Lists files that should not be committed to Git.
- Includes `node_modules`, `.env`, `build`, and test output.
- Purpose: keep secret keys and generated files out of source control.

### `.env.example`
- A template for required environment variables.
- Purpose: tell developers which API keys are needed.

### `firebase.json`
- Firebase hosting configuration.
- `public: "build"` means Firebase serves the production build.
- `rewrites` makes React Router work by sending all URLs to `index.html`.
- Purpose: deploy the app as a single page application.

### `.firebaserc`
- Specifies the default Firebase project ID.
- Purpose: connect the repo to the Firebase project for hosting.

### `build/`
- Contains generated production-ready files.
- Purpose: output of `npm run build`.
- Note: this folder is generated and not edited manually.

### `public/`
- Static files served by the app.
- `index.html`: main HTML file where React mounts.
- `manifest.json`: metadata for Progressive Web App features.
- `favicon.ico`: browser icon.
- Purpose: host static shell resources needed by the web app.

### `assets/`
- Contains images and static media.
- `Flix _Genie.jpg`: a project image asset.
- Purpose: store images used in the website.

## Source Code Files - `src/`

### `src/index.js`
- Entry point for React.
- Imports `App` and renders it into the page.
- Purpose: start the React application.

### `src/App.js`
- Wraps the app with Redux state provider and persistence gate.
- Purpose: provide global state to all components.

### `src/index.css`
- Tailwind CSS entry file.
- Includes Tailwind directives: `@tailwind base`, `@tailwind components`, `@tailwind utilities`.
- Purpose: setup Tailwind styling.

### `src/App.css`
- Empty file.
- Purpose: placeholder for app-level CSS if needed.

### `src/reportWebVitals.js`
- Helper to measure app performance if desired.
- Purpose: optional performance tracking.

### `src/setupTests.js`
- Default CRA test setup file.
- Purpose: configure Jest DOM for tests.

## Redux / State Files - `src/utils/`

### `src/utils/appStore.js`
- Configures Redux store and Redux Persist.
- Combines state slices: user, movies, gpt, config.
- Purpose: central state manager for the app.

### `src/utils/userSlice.js`
- Manages authenticated user state.
- Contains actions: `addUser`, `removeUser`.
- Purpose: track the signed-in user.

### `src/utils/moviesSlice.js`
- Holds movie lists and selected movie data.
- State values include now playing, trailer, popular, top rated, upcoming, trending, and selected movie details.
- Purpose: store movie API results for the UI.

### `src/utils/gptSlice.js`
- Stores GPT search visibility and results.
- Actions: `toggleGptSearchView`, `addGptMovieResult`.
- Purpose: control GPT search UI and data.

### `src/utils/configSlice.js`
- Stores app configuration values, currently only language.
- Action: `changeLanguage`.
- Purpose: change UI language settings.

### `src/utils/constants.js`
- Stores constants used across the app.
- Includes logo URL, avatar image, API headers, image base URL, background image, supported languages, and environment keys.
- Purpose: central place for shared configuration.

### `src/utils/validate.js`
- Contains simple form validation logic for email and password.
- Purpose: verify user input on login and signup.

### `src/utils/firebase.js`
- Wraps Firebase authentication APIs.
- Supports real Firebase auth when `REACT_APP_FIREBASE_KEY` is present.
- Provides mock auth when Firebase key is missing.
- Purpose: enable authentication in development without forcing real Firebase.

### `src/utils/groqai.js`
- Creates a GROQ client using `groq-sdk`.
- If the key is missing, it logs a message and disables GPT search.
- Purpose: provide AI chat completion support.

## UI Components - `src/components/`

### `src/components/Body.js`
- Defines app routes with React Router.
- Routes:
  - `/` -> `Login`
  - `/browse` -> `Browse`
  - `/movie/:id` -> `MovieDetails`
- Purpose: main navigation structure.

### `src/components/Login.js`
- Shows the login/signup form.
- Uses `useRef` to read input values.
- Calls Firebase auth wrappers to sign in or create an account.
- Updates Redux user state on success.
- Purpose: allow users to sign in and sign up.

### `src/components/Header.js`
- Displays logo, sign out, GPT button, and language selector.
- Watches Firebase auth state and updates routes accordingly.
- Purpose: top navigation and auth controls.

### `src/components/Browse.js`
- Shows the browse page when a user is signed in.
- Calls custom hooks to load movie data.
- Switches between normal browse and GPT search pages.
- Purpose: main movie browsing page.

### `src/components/MainContainer.js`
- Shows the first featured movie from now playing list.
- Displays title and video background.
- Purpose: hero section on the browse page.

### `src/components/SecondaryContainer.js`
- Displays multiple movie lists.
- Purpose: show movie categories below the hero section.

### `src/components/MovieList.js`
- Renders a horizontal scroll list of movie cards.
- Purpose: display each category as a row.

### `src/components/MovieCard.js`
- Shows one movie poster and links to its detail page.
- Purpose: clickable movie tile.

### `src/components/MovieDetails.js`
- Fetches movie details for a selected movie ID.
- Renders trailer and details components.
- Purpose: movie detail page.

### `src/components/MovieTrailer.js`
- Embeds the movie's YouTube trailer.
- Uses the TMDB video API to find the trailer key.
- Purpose: play the movie preview.

### `src/components/MovieData.js`
- Displays movie title, overview, release date, genres, rating, and language.
- Purpose: show detailed metadata.

### `src/components/VideoBackground.js`
- Embeds a YouTube trailer as full-screen background.
- Purpose: create the page hero experience.

### `src/components/VideoTitle.js`
- Shows a title, description, and action buttons.
- Purpose: hero text overlay.

### `src/components/GptSearch.js`
- Displays the GPT search page.
- Includes search input and suggestion output.
- Purpose: AI recommendation feature.

### `src/components/GptSearchBar.js`
- Sends a prompt to GROQ
- Parses returned movie names
- Calls TMDB search for each returned movie
- Stores results in Redux
- Purpose: AI-powered movie search flow.

### `src/components/GptMovieSuggestions.js`
- Reads GPT movie suggestions from Redux
- Shows rows of TMDB search results for each suggested movie
- Purpose: display AI recommendation results.

## Custom Hooks - `src/hooks/`

### `src/hooks/useNowPlayingMovies.js`
- Fetches TMDB now-playing movies.
- Uses memoization so the fetch runs only once per session.
- Stores results in Redux.

### `src/hooks/usePopularMovies.js`
- Fetches TMDB popular movies.
- Purpose: load popular movie list.

### `src/hooks/useTopRatedMovies.js`
- Fetches TMDB top-rated movies.
- Purpose: load top-rated category.

### `src/hooks/useUpcomingMovies.js`
- Fetches TMDB upcoming movies.
- Purpose: load upcoming movie list.

### `src/hooks/useTrendingShows.js`
- Fetches TMDB trending TV shows.
- Purpose: load TV show list.

### `src/hooks/useMovieTrailer.js`
- Fetches video data for a selected movie.
- Picks the first trailer if available.
- Purpose: load trailer data for the hero and details pages.

## How Data Moves Inside the App

1. `index.js` starts React and renders `App`.
2. `App` adds Redux state to every component.
3. `Body` chooses the page based on URL.
4. The `Login` screen may update `store.user` after successful auth.
5. The `Browse` screen runs hooks to fetch movie lists.
6. Each hook calls TMDB and saves results in Redux state.
7. `SecondaryContainer` and `MovieList` read the movie lists from Redux.
8. Clicking a `MovieCard` changes the route to `/movie/:id`.
9. `MovieDetails` fetches details and saves them to Redux.
10. `MovieTrailer` and `MovieData` read the selected movie details.
11. `GptSearchBar` sends a prompt to GROQ and then searches TMDB for returned names.
12. `GptMovieSuggestions` shows the movie results returned by TMDB.

## Frontend / Backend Communication

- There is no custom backend server in this repository.
- The app calls external services directly from the browser:
  - TMDB API for movie lists, search, movie details, and video trailers
  - Firebase Auth for login/signup and auth state
  - GROQ SDK for AI chat completion
- This is a frontend-first architecture.

## Database Use

- There is no separate database file or database code.
- Firebase is used only for authentication.
- The app does not store user data in Firestore or Realtime Database.
- The main data comes from TMDB and runtime state stored in Redux.

## Why This Setup Works

- React makes the UI interactive and component-based.
- Redux stores movie data and user login state for consistent access.
- Tailwind CSS makes styling fast and responsive.
- External APIs let the app show real movie information without writing a backend.
- Environment variables keep API keys secret from source code.

## Notes and Observations

- Some files are placeholders or default Create React App files, such as `src/App.css`, `src/setupTests.js`, and `public/manifest.json`.
- The `assets/Flix _Genie.jpg` file is not currently referenced by the app code.
- The code contains a clear fallback path for missing API keys, which is good for demos.

## Diagram - Simple Story

```
User opens app
    ↓
React loads App
    ↓
Body routes to Login or Browse
    ↓
Login uses Firebase or mock auth
    ↓
Browse uses hooks to fetch TMDB movie lists
    ↓
Movie list data stored in Redux
    ↓
User clicks a movie
    ↓
MovieDetails loads trailer and metadata
    ↓
Result displays on screen
```

## Recommended Improvements

- Add route protection so unauthorized users cannot access `/browse` or `/movie/:id`.
- Rename `Mock` logic and separate it into a proper test utility.
- Avoid duplicate trailer fetches by cleaning up `useMovieTrailer` and `MovieTrailer`/`VideoBackground` usage.
- Add clear loading status and error messages for network calls.
- Improve the app manifest and icons to match the app brand.

## Conclusion

This project is a clean example of a React frontend app that connects to APIs for content and authentication. It is a good foundation for learning React, Redux, client-side routing, and API integration.
