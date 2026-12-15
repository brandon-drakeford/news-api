# Hacker News Search

Search [Hacker News](https://news.ycombinator.com/) stories using the [Algolia HN API](https://hn.algolia.com/api). Results display as cards with story text, author, relative timestamps, points, and comment counts. Supports full pagination.

## Stack

- [React 19](https://react.dev/) — UI
- [TanStack Query](https://tanstack.com/query) — story fetching, caching and retries
- [Axios](https://www.npmjs.com/package/axios) — HTTP requests
- [Semantic UI CSS](https://semantic-ui.com/) — styling
- [Vite](https://vitejs.dev/) — build tool

## Getting Started

1. Clone the repo and use Node.js 22.12 or newer
2. `npm ci`
3. `npm run dev` — runs on `http://localhost:5173`

## Checks

Run `npm test` for the Vitest regression suite with mocked API responses.
Run `npm run build` to type-check the project and create a production build in `dist`.

## Live Demo

[news-api-search.netlify.app](https://news-api-search.netlify.app/)
