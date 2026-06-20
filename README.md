# KidRove — AI & Robotics Summer Workshop

A full-stack workshop landing page built with React.js + Express.js + MongoDB.

## Project Structure

```
kidrove-workshop/
├── frontend/          # React app
└── backend/           # Express API
```

## Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env    # update MONGODB_URI if needed
npm run dev             # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm start               # runs on http://localhost:3000
```

> The frontend proxies `/api/*` to `http://localhost:5000` via `package.json "proxy"`.

## API

### `POST /api/enquiry`

Register interest in the workshop.

**Request Body**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876543210"
}
```

**Success Response (201)**
```json
{
  "success": true,
  "message": "Registration successful! We'll contact you within 24 hours.",
  "data": {
    "id": "...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "registeredAt": "2026-06-18T10:00:00.000Z"
  }
}
```

**Validation Error (422)**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "phone", "message": "Enter a valid 10-digit mobile number" }]
}
```

### `GET /api/enquiry`

List all registered enquiries (admin use). Supports `?page=1&limit=20`.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Server port |
| `MONGODB_URI` | `mongodb://localhost:27017/kidrove_workshops` | MongoDB connection string |
| `NODE_ENV` | `development` | Environment |
| `FRONTEND_URL` | `http://localhost:3000` | CORS origin |

## Tech Stack

- **Frontend**: React 18, CSS custom properties, vanilla CSS (no UI library)
- **Backend**: Node.js, Express 4, Mongoose, express-validator
- **Database**: MongoDB

## Design Decisions

- Deep purple + teal + orange palette — reflects a techy, energetic, and approachable vibe for kids
- `Syne` (display) + `DM Sans` (body) — distinctive but readable pair
- Custom animated robot illustration — pure CSS/HTML, no image assets needed
- Accordion FAQ, success/error states, loading spinners all built from scratch

## Deployment

- **Frontend**: Deploy `/frontend` to Vercel or Netlify (set `REACT_APP_API_URL` env var)
- **Backend**: Deploy `/backend` to Railway, Render, or Fly.io (set `MONGODB_URI` to Atlas URI)

---

## Candidate Note

**Approach**: I started with a clear design system — 4 token colors, 2 typefaces, a signature CSS-only robot — before writing a single component. The component tree mirrors real production patterns: custom hooks for form state, a validation middleware on the backend, a Mongoose model with proper indexes and a duplicate-email check. I deliberately avoided component libraries to show raw CSS capability.

**If I had more time**: I'd add TypeScript across the board, a proper admin dashboard to view/export enquiries, email confirmation via Nodemailer, and a Stripe/Razorpay payment integration so the full enrollment funnel works end-to-end. I'd also add E2E tests with Playwright.
