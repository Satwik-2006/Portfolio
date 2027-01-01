# Nyavanandi Satwik Kumar — Developer Portfolio

Personal portfolio website for **Nyavanandi Satwik Kumar** (B.Tech 4th Year, Information Technology, Marri Laxman Reddy Institute of Technology and Management — CGPA **7.02**).

## Open Live Website

- **Live Website (Google Cloud Run — Full App with Persistent Inbox):** [https://satwik-portfolio-253200348504.asia-east1.run.app](https://satwik-portfolio-253200348504.asia-east1.run.app)
- **Alternate Cloud Run URL:** [https://satwik-portfolio-umi6kiunyq-de.a.run.app](https://satwik-portfolio-umi6kiunyq-de.a.run.app)
- **Static Mirror (GitHub Pages):** [https://satwik-2006.github.io/Portfolio/](https://satwik-2006.github.io/Portfolio/)
- **Repository:** [https://github.com/Satwik-2006/Portfolio](https://github.com/Satwik-2006/Portfolio)
- **Direct Gmail:** `sathvik0306@gmail.com`

## Highlights

- **Recruiter-Ready Summary & Background:** Focused on Software Engineering, Full-Stack, Android, and IT Analyst opportunities, grounded in real shipped repositories and Club Litereise leadership.
- **All 8 Public GitHub Projects:** Filterable showcase (`All`, `Featured`, `Web`, `Android`, `Archive`) with concise engineering briefs, technical detail modals, and openable links to live deployments, Android APKs, and source repositories.
  1. [Deccan Brew (`Caffeineee`)](https://satwik-2006.github.io/Caffeineee/)
  2. [India & Goa Now (`goa-travel-and-party`)](https://satwik-2006.github.io/goa-travel-and-party/)
  3. [SharingDock — Study Archive (`SharingDock`)](https://satwik-2006.github.io/SharingDock/)
  4. [MLRITM Anvaya Student App (`mlritm-anvaya-android`)](https://github.com/Satwik-2006/mlritm-anvaya-android/releases/tag/v1.0.0)
  5. [Developer Portfolio (`Portfolio`)](https://satwik-portfolio-253200348504.asia-east1.run.app)
  6. [Personal Portfolio v1 (`Satwik-2006.github.io-portfolio`)](https://satwik-2006.github.io/Satwik-2006.github.io-portfolio/)
  7. [GitHub Pages Root (`Satwik-2006.github.io`)](https://satwik-2006.github.io/)
  8. [Polyglot Starter Sandbox (`C-Windows-System32-cmd.exe`)](https://github.com/Satwik-2006/C-Windows-System32-cmd.exe)
- **Interactive Messaging & Persistent Inbox:**
  - Floating-label contact form with quick topic chips (`IT Job Role`, `Internship`, `Collaboration`, `Say Hello`), recruiter template, validation, and live character counter.
  - On the live Cloud Run site, messages save persistently to the inbox via Google Sign-In (`signInWithPopup`) protected by audited `firestore.rules` (verified owner `sathvik0306@gmail.com` gets a live **Inbox** with **Mark read / unread**, **Reply in Gmail ↗**, and **Delete**; senders see **Your Sent Messages**).
  - Always keeps live-synced **Open in Gmail ↗**, **Default Mail App (`mailto:`)**, and **Copy Message** buttons right below the form (and falls back cleanly to FormSubmit on static GitHub Pages / `file://`).
- **Glassmorphic Dark Theme + Light Toggle:** Inspired by the published `Satwik-2006.github.io-portfolio` site (floating pill glass navbar, subtle drifting cyan/cerulean ambient orbs, `Outfit` + `Inter` typography, hover-overlay project cards, and floating-label contact inputs), evolved with crisp contrast and a persisted light mode toggle.

## Run Locally

```bash
git clone https://github.com/Satwik-2006/Portfolio.git
cd Portfolio
npm install   # or: bun install
npm start     # serves at http://localhost:8080
```

You can also open `index.html` directly in a browser for a quick offline preview (using the pre-filled **Open in Gmail ↗**, **Default Mail App**, and **Copy Message** buttons).

## GitHub Pages FormSubmit Note

When using the static GitHub Pages mirror (`https://satwik-2006.github.io/Portfolio/`), the very first submission via FormSubmit sends a one-time confirmation email to `sathvik0306@gmail.com` — click **Activate Form** once to enable direct inbox forwarding there. On the primary Google Cloud Run site, inquiries save immediately to your inbox with no FormSubmit activation needed.
