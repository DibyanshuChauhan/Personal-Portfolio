# DIBYANSHU.CHAUHAN — Full-Stack Developer Portfolio (MERN)

A production-ready personal developer portfolio for **Dibyanshu Chauhan**, designed around **The Digital Architect** visual identity (Swiss editorial layout, architectural grid lines, high-contrast typography, and persistent dark/light theme switching) and backed by an **Express + MongoDB + Zod + Nodemailer** API.

---

## Architecture & Project Structure

```text
/
├── client/                     # React 19 + Vite + Tailwind CSS v4 Frontend
│   ├── public/                 # Favicon, OG image, robots.txt, sitemap.xml, Resume PDF
│   └── src/
│       ├── components/         # Navbar, Footer, HeroTerminal, ProjectMockups, Reveal, SectionHeader
│       ├── hooks/              # useTheme (color-scheme), useScrollSpy
│       ├── lib/                # Axios API client, scroll helper, verified portfolioData
│       ├── pages/              # HomePage, NotFoundPage (404)
│       ├── sections/           # Hero, About, Skills, Projects, Education, Experience, Philosophy, Contact
│       └── styles/             # Design tokens, light-dark(), accessibility & motion rules
├── server/                     # Node.js + Express 5 + Mongoose Backend
│   ├── config/                 # env.js, db.js
│   ├── controllers/            # contactController.js, healthController.js
│   ├── middleware/             # rateLimiter.js, validateContact.js, errorHandler.js
│   ├── models/                 # ContactMessage.js
│   ├── routes/                 # contactRoutes.js, healthRoutes.js
│   ├── tests/                  # Node test runner integration suite
│   ├── utils/                  # sanitize.js, mailer.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── RESUME.pdf
```

---

## Key Features

- **The Digital Architect Design System**: Deep charcoal (`#101110`), graphite (`#191B19`), warm ivory (`#F1F0E8`), muted electric lime (`#C5F36A`), and Space Grotesk / Inter / IBM Plex Mono typography, paired with a high-contrast Swiss light theme via CSS `color-scheme` and `light-dark()`.
- **Interactive Developer Workspace**: Custom hero command console (`whoami`, `stack`, `ai-agent`, `projects`, `contact`, `clear`).
- **Editorial Project Previews**: Asymmetrical project showcases with interactive UI mockups for **AI-Powered Web Search & Email Assistant** and **ExpenseX**, linking to verified GitHub repositories and Render live demos.
- **Accessible Contact Pipeline**: Client-side `:user-invalid` + ARIA error announcements, honeypot spam protection, Zod validation, `express-rate-limit`, Helmet security headers, strict CORS allowlist, MongoDB persistence, and optional Nodemailer SMTP alerts.
- **Smooth Scrolling & Motion**: Native CSS smooth scrolling with lightweight `IntersectionObserver` section reveals and `prefers-reduced-motion` support.

---

## Local Setup

### 1. Prerequisites
- Node.js `v20+` (tested on `v26.3.0`)
- MongoDB Atlas URI or local MongoDB instance (required for persisting contact submissions)

### 2. Install Dependencies
```bash
npm run install:all
```
*(Also run `npm install` at the root if `concurrently` is not installed yet.)*

### 3. Configure Environment Variables
Copy `.env.example` to `.env` in the project root and populate your credentials:
```bash
cp .env.example .env
```

Required / optional variables:
- `PORT=5000`
- `MONGODB_URI=...` (MongoDB connection string)
- `ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL` *(optional email alerts)*

### 4. Run in Development
```bash
npm run dev
```
- Frontend Vite dev server: `http://localhost:5173` (proxies `/api/*` to `http://localhost:5000`)
- Backend Express API: `http://localhost:5000`

### 5. Run Backend Tests & Production Build
```bash
npm --prefix server test
npm run build
```

---

## Single-Service Production Deployment (Render)

1. **Build Command**:
   ```bash
   npm run install:all && npm run build
   ```
2. **Start Command**:
   ```bash
   npm start
   ```
3. **Environment Variables on Render**:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your-mongodb-atlas-uri>`
   - `ALLOWED_ORIGINS=https://<your-render-domain>.onrender.com`
   - Optional SMTP variables if email notifications are desired.

When `NODE_ENV=production`, `server/app.js` automatically serves `client/dist/` and routes unmatched `GET` requests to `index.html`.
