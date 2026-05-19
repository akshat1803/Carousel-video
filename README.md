
## Features

- **Dual-carousel UI** — horizontal outer carousel for browsing, full-screen inner slider for playback
- **Smart autoplay** — videos play automatically when 60% visible using Intersection Observer; pause when scrolled away
- **Social interactions** — like/unlike videos with live count updates; share via clipboard copy
- **Keyboard navigation** — Arrow Left/Right to navigate slides, Escape to close the player
- **Performance optimizations** — lazy thumbnail loading, `preload="none"` for videos, only renders ±2 slides around the active index
- **Dark theme** — Tailwind CSS utility-first styling on a gray-950 background

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite 5 |
| Styling | Tailwind CSS 3, PostCSS |
| Data fetching | TanStack React Query 5, Axios |
| Backend | Node.js, Express 4, TypeScript |
| Data store | In-memory JSON (no database) |

---

## Project Structure

```
Assignment/
├── client/                  # React frontend
│   └── src/
│       ├── components/
│       │   ├── OuterCarousel/   # Horizontal thumbnail carousel
│       │   │   ├── OuterCarousel.tsx
│       │   │   └── VideoCard.tsx
│       │   ├── InnerSlider/     # Full-screen video player modal
│       │   │   ├── InnerSlider.tsx
│       │   │   ├── VideoSlide.tsx
│       │   │   ├── VideoControls.tsx
│       │   │   └── ProgressBar.tsx
│       │   └── UI/
│       │       └── Spinner.tsx
│       ├── hooks/
│       │   ├── useVideos.ts               # React Query data hook
│       │   └── useIntersectionObserver.ts # Viewport visibility hook
│       ├── services/
│       │   └── api.ts           # Axios API client
│       └── types/
│           └── index.ts         # Shared TypeScript interfaces
│
└── server/                  # Express backend
    └── src/
        ├── routes/
        │   ├── videos.ts    # GET /api/videos
        │   ├── like.ts      # POST /api/like
        │   └── share.ts     # POST /api/share
        ├── data/
        │   └── videos.json  # Static video dataset (13 nature videos)
        └── index.ts         # Express app entry point
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Clone the repository

```bash
git clone <repository-url>
cd Assignment
```

### 2. Set up the server

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Set up the client

Open a new terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## Environment Variables

### Server (`server/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Port the Express server listens on |
| `CLIENT_ORIGIN` | `http://localhost:3000` | Allowed CORS origin |

### Client (`client/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |

---

## API Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/api/videos` | — | Returns all videos |
| `POST` | `/api/like` | `{ videoId: string }` | Increments like count for a video |
| `POST` | `/api/share` | `{ videoId: string, platform: "copy" \| "whatsapp" \| "instagram" \| "twitter" }` | Tracks a share event |

### Video object

```typescript
{
  id: string
  title: string
  description: string
  url: string
  thumbnail: string
  likes: number
  shares: number
  createdAt: string
}
```

> **Note:** Like and share counts are stored in memory and reset when the server restarts.

---

## Scripts

### Client

```bash
npm run dev      # Start Vite dev server (port 3000)
npm run build    # Type-check and build for production
npm run preview  # Preview the production build
```

### Server

```bash
npm run dev      # Start with Nodemon + ts-node (hot reload)
npm run build    # Compile TypeScript to dist/
npm run start    # Run the compiled build
```

---

## How It Works

1. On load, the client fetches all videos from `GET /api/videos` via React Query (5-minute cache).
2. The **OuterCarousel** renders video thumbnails horizontally. Clicking a card opens the **InnerSlider** modal at that index.
3. Inside the modal, the active **VideoSlide** autoplays. An Intersection Observer pauses any video that leaves the viewport.
4. Pressing the like button calls `POST /api/like` and optimistically updates the UI count.
5. Pressing share copies the video URL to the clipboard and calls `POST /api/share`.
