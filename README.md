# BHATKANTI TOURS NAGPUR – Travel Booking Website

Official web platform for **BHATKANTI TOURS NAGPUR** (`Nagpur, Maharashtra, India`).

## Features
- **3 Core Pages + Legal Pages**:
  - **Home (`/`)**: Hero showcase, About Us, Why Choose Us, 4 Popular Destinations (Pachmarhi, Himachal Pradesh, Kashmir, Konkan), clearly labeled Sample Demo Reviews, and CTA.
  - **Our Tour Packages (`/packages`)**: 16 packages (4 per destination) with destination & traveller filters, search, expandable day-by-day sample itinerary modal, transparent `"Contact for Best Price"` / `"Get a Custom Quote"` policy, Enquire Now, and package-specific WhatsApp links.
  - **Contact & Travel Enquiry (`/contact`)**: Full validated enquiry form with honeypot spam trap, rate limiting, SQLite persistence, unique reference numbers (`BTN-YYYYMMDD-XXXX`), server-side email notifications to `bhatkantitoursnagpur@gmail.com`, and WhatsApp follow-up.
- **Multilingual AI Travel Chatbot (`Bhatkanti Travel Assistant`)**: Floating bottom-right widget supporting **English, हिंदी, and मराठी**, explaining all 16 packages, collecting enquiry details, displaying a confirmation summary, and submitting directly to the backend DB & email workflow.
- **WhatsApp Integration**: Floating WhatsApp button (`+91 9021463880`) and per-package pre-filled WhatsApp enquiries.

---

## Quick Start

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3001` in your browser.

For development with hot-reload:
1. Terminal 1: `npm run server` (runs Express API on port `3001`)
2. Terminal 2: `npm run dev` (runs Vite frontend on port `5173` with `/api` proxied to `3001`)

---

## Configuration (`.env`)

Copy `.env.example` to `.env` and fill in your credentials (never commit `.env` or expose keys in `src/`):

### 1. Email Delivery (`bhatkantitoursnagpur@gmail.com`)
Choose **either** Resend or Gmail SMTP:

- **Option A — Resend (Recommended)**:
  ```env
  RESEND_API_KEY=re_xxxxxxxxxxxxx
  EMAIL_FROM="Bhatkanti Tours Nagpur <onboarding@resend.dev>"
  ```
- **Option B — Gmail SMTP (App Password)**:
  1. Enable 2-Step Verification on `bhatkantitoursnagpur@gmail.com`.
  2. Create an App Password under Google Account → Security → App Passwords.
  3. Set in `.env`:
     ```env
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=587
     SMTP_SECURE=false
     SMTP_USER=bhatkantitoursnagpur@gmail.com
     SMTP_PASS=your_16_char_app_password
     ```

### 2. AI Travel Chatbot API Key (Optional)
The built-in multilingual (English/Hindi/Marathi) assistant works out-of-the-box for package discovery and enquiry submission. To upgrade conversational answers with an LLM, add one of:
```env
GEMINI_API_KEY=your_gemini_api_key
# OR
OPENAI_API_KEY=your_openai_api_key
```

### 3. Database Configuration (SQLite)
Enquiries are automatically stored in SQLite using Node.js built-in `node:sqlite`:
```env
DB_PATH=./data/bhatkanti.sqlite
```

---

## Deploy on Render.com & Embed in Google Sites

1. Push this project folder to a GitHub repository (`.gitignore` excludes `.env`, `node_modules/`, `dist/`, and `data/`).
2. In **Render.com**, click **New + → Blueprint** (or **Web Service**) and connect your GitHub repository.
   - `render.yaml` automatically configures:
     - **Build Command:** `npm install && npm run build`
     - **Start Command:** `npm start`
     - **Node Version:** `24.13.0`
     - **Health Check:** `/api/health`
3. In Render Dashboard → **Environment**, add your secret keys:
   - `RESEND_API_KEY` (or `SMTP_PASS` Gmail App Password) so enquiries immediately email `bhatkantitoursnagpur@gmail.com`.
   - Optional: `GEMINI_API_KEY` or `OPENAI_API_KEY` for LLM-enhanced chatbot replies.
4. Once Render gives you a live URL (e.g., `https://bhatkanti-tours-nagpur.onrender.com`), open **Google Sites (`sites.google.com`)**:
   - Click **Insert → Embed → By URL**, paste your Render URL, and resize to full width (`frameguard` is already configured so Google Sites embedding works cleanly).
   - **Note on Render Free Tier:** On Render's Free plan, the local SQLite file resets when the instance sleeps/redeploys, so configuring `RESEND_API_KEY` or Gmail SMTP is important so every enquiry is permanently delivered to your inbox (`bhatkantitoursnagpur@gmail.com`).

