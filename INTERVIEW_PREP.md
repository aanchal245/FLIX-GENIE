# FlixGenie — Interview Preparation

---

## Q&A Section

---

**Tell me about your project.**

FlixGenie is an AI-powered movie discovery web app. It looks and feels like Netflix but instead of watching movies, users can browse real movie data and use an AI search feature to find movies by describing what they want in plain English — like "suggest me a scary movie" or "movies like Inception."

---

**What problem does your project solve?**

Normal movie apps show you what is trending or popular, but they don't understand what you actually want. If you want "a funny movie set in the 90s" or "a thriller with a twist ending," regular search doesn't help. FlixGenie solves this by letting you describe what you want in natural language and the AI finds matching movies for you.

---

**Why did you choose this project?**

I wanted to build something that goes beyond a basic CRUD app. This project gave me the chance to work with multiple real APIs together — movie data, AI, and authentication — all in one app. It also helped me learn how to manage complex state in a React app using Redux.

---

**What is your role in the project?**

I am the sole developer. I designed the UI, integrated all the APIs, set up the Redux store, handled authentication, and deployed the app on Firebase Hosting.

---

**Is it individual or team project?**

It is an individual project. I built everything from scratch on my own.

---

**What technologies did you use?**

- React 18 — for building the UI
- Tailwind CSS — for styling
- Redux Toolkit — for state management
- Redux Persist — to keep user logged in after page refresh
- Firebase Authentication — for login and signup
- TMDB API — to fetch real movie data, posters, and trailers
- Groq API (LLaMA 3 model) — for AI-powered movie search
- React Router DOM — for page navigation
- Firebase Hosting — for deployment

---

**Why did you choose those technologies?**

- React because it is component-based and makes building dynamic UIs easy
- Redux Toolkit because the app has multiple data sources (user, movies, AI results, language config) and managing all of it with just useState would get messy
- Redux Persist so the user does not get logged out on page refresh
- Groq instead of OpenAI because Groq is completely free and much faster for simple queries
- TMDB because it is a free and reliable movie database with a good API
- Tailwind CSS because it speeds up styling without writing separate CSS files

---

**What challenges did you face?**

1. **Auth state on refresh** — When the page refreshed, the user got logged out. I solved this using Redux Persist to save the user session in localStorage.

2. **API keys security** — All API calls happen from the frontend which means keys are visible in the browser. In a real production app this would need a backend to hide the keys.

3. **Parallel API calls** — After Groq returns 5 movie names, I had to search each one on TMDB. I used Promise.all to run all 5 searches at the same time instead of one by one, which made it much faster.

4. **App crashing without API keys** — I built a mock authentication fallback so the app still works locally even without a Firebase key, and shows a proper message when Groq key is missing instead of crashing.

---

**What features did you implement?**

- User signup and login with Firebase Authentication
- Auto-redirect based on login state
- Browse page with movie categories — Now Playing, Popular, Top Rated, Upcoming, Trending Shows
- Auto-playing YouTube trailer in the background on the homepage
- AI-powered GPT Search using Groq (LLaMA 3 model)
- Movie search results with posters fetched from TMDB
- Multi-language support (English, Hindi, Kannada)
- Responsive design for mobile and desktop
- Redux Persist for session management
- Mock auth fallback for local development without API keys

---

**What improvements can be added in future?**

- Add a Node.js backend to hide API keys securely
- Add a Watchlist feature so users can save movies
- Add direct movie title search, not just AI search
- Add loading skeletons so the UI does not look empty while data loads
- Add error boundaries so the app shows a proper error page instead of blank screen
- Add user profile with watch history
- Improve mobile responsiveness

---
---

## 2-3 Minute Project Explanation (Speak This in Interview)

"I built a project called FlixGenie — it is an AI-powered movie discovery web app built using React.

The idea behind the project is simple. When you open the app, it looks similar to Netflix. You log in or sign up, and you land on a browse page where movies are displayed in different categories like Now Playing, Popular, Top Rated, and Upcoming. All this movie data is fetched in real time from the TMDB API — The Movie Database — which is a free public movie database. On the homepage, a movie trailer plays automatically in the background using YouTube embed.

The main feature that makes this project different is the GPT Search. There is a button in the header called GPT Search. When you click it, you get a search bar where you can type anything in natural language — for example 'suggest me a thriller with a twist ending' or 'funny Bollywood movies from the 90s.' This query is sent to the Groq API which runs the LLaMA 3 AI model. The AI responds with 5 movie names. Then I take those 5 names and run parallel API calls to TMDB using Promise.all to fetch the actual posters, ratings, and details for each movie. The results are then displayed as movie cards on the screen.

For authentication I used Firebase. The user slice in Redux is persisted using Redux Persist so even if you refresh the page, you stay logged in. The app also has multi-language support — you can switch between English, Hindi, and Kannada in the GPT search view.

For state management I used Redux Toolkit with four slices — user slice for auth, movies slice for all movie data, gpt slice for AI search results, and config slice for language settings.

One thing I am proud of is that I also handled the case where API keys are not available. If Firebase key is missing, the app uses a mock authentication system so it still works locally. If Groq key is missing, the GPT Search button is disabled with a proper message instead of crashing.

The app is deployed on Firebase Hosting.

If I were to improve it, the biggest thing I would add is a Node.js backend to proxy all API calls so the keys are never exposed in the browser. I would also add a watchlist feature and proper loading skeletons for better user experience."
