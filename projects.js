/* All public GitHub repositories for Satwik-2006 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "caffeineee",
    index: "01",
    title: "Deccan Brew (Caffeineee)",
    repo: "Satwik-2006/Caffeineee",
    repoUrl: "https://github.com/Satwik-2006/Caffeineee",
    liveUrl: "https://satwik-2006.github.io/Caffeineee/",
    liveLabel: "Live Web App",
    releaseUrl: "https://github.com/Satwik-2006/Caffeineee/releases/tag/v1.0.0",
    releaseLabel: "Android APK",
    image: "assets/project-caffeineee.jpg",
    imageAlt: "Overhead editorial still life representing Deccan Brew Hyderabad specialty cafés app",
    year: "Dec 2026",
    language: "Kotlin",
    categories: ["featured", "android", "web"],
    featured: true,
    shortBrief:
      "Native Android app and live web companion for exploring Hyderabad's Top 100 cafés with live IST open/closed status, OpenStreetMap Overpass sync, stacked dine-in offer billing, and NPCI UPI Scan & Pay with bill splitting.",
    highlights: [
      "Curated dataset covering 100 active Hyderabad cafés & heritage Irani chai spots across Jubilee Hills, Banjara Hills, Gachibowli, HITEC City, and Charminar.",
      "Real-time IST status engine computing open/closing-soon states (including late-night rollover), crowd estimates, and Haversine distances/ETAs every 60 seconds.",
      "Interactive offline vector Canvas map of Hyderabad plus live OpenStreetMap Overpass café sync and automatic deduplication.",
      "NPCI UPI Scan & Pay powered by CameraX + ZXing QR scanning, gallery QR decoding, GPay/PhonePe/Paytm/BHIM intent launch, and 2–8 way bill splitting.",
      "GitHub Actions CI pipeline running unit tests and building downloadable APKs automatically on push."
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "CameraX", "ZXing", "NPCI UPI", "OpenStreetMap"]
  },
  {
    id: "goa-travel-and-party",
    index: "02",
    title: "India & Goa Now",
    repo: "Satwik-2006/goa-travel-and-party",
    repoUrl: "https://github.com/Satwik-2006/goa-travel-and-party",
    liveUrl: "https://satwik-2006.github.io/goa-travel-and-party/",
    liveLabel: "Live Website",
    image: "assets/project-goa.jpg",
    imageAlt: "Golden-hour Arabian Sea coastline representing the India and Goa Now real-time travel app",
    year: "Dec 2026",
    language: "Python · JS",
    categories: ["featured", "web"],
    featured: true,
    shortBrief:
      "Zero-dependency, full-stack real-time travel guide covering Goa's flagship spots, nightlife, and cafés alongside 93 destinations across all 28 Indian states and 8 union territories with live weather, sea telemetry, and map radar.",
    highlights: [
      "Pure Python 3 standard-library HTTP + Server-Sent Events (SSE) + SQLite server broadcasting live check-ins, crowd scores, and event drops across tabs.",
      "Live Open-Meteo weather and Arabian Sea/coastal marine telemetry across 10 regional zones with graceful seasonal fallback.",
      "Interactive Leaflet + OpenStreetMap map radar and on-demand Overpass API discovery across India.",
      "Adapts cleanly to static GitHub Pages mode using direct browser Open-Meteo calls, Overpass, BroadcastChannel, and localStorage."
    ],
    stack: ["Python 3", "JavaScript", "SQLite", "SSE", "Open-Meteo API", "Leaflet", "CSS3"]
  },
  {
    id: "sharingdock",
    index: "03",
    title: "SharingDock — Study Archive",
    repo: "Satwik-2006/SharingDock",
    repoUrl: "https://github.com/Satwik-2006/SharingDock",
    liveUrl: "https://satwik-2006.github.io/SharingDock/",
    liveLabel: "Live PWA",
    releaseUrl: "https://satwik-2006.github.io/SharingDock/download/SharingDock.apk",
    releaseLabel: "Android APK",
    image: "assets/project-sharingdock.jpg",
    imageAlt: "Minimalist notebooks and frosted folder representing SharingDock zero-PII study archive",
    year: "Dec 2026",
    language: "JavaScript · Node.js",
    categories: ["featured", "web", "android"],
    featured: true,
    shortBrief:
      "Open-access, zero-PII academic study archive (PWA + Android APK + Node.js server) for sharing notes, exam papers, and lab manuals with hashed emails, credential isolation, and server-side EXIF metadata stripping.",
    highlights: [
      "Zero personal information stored: raw emails are never persisted — only keyed HMAC-SHA256 hashes (or SHA-256 in browser-local static mode).",
      "Physical separation of auth credentials and accounts: scrypt + per-user random salt and HttpOnly SameSite=Strict session cookies with CSRF checks.",
      "Automatic server-side stripping of EXIF, GPS, XMP, and IPTC metadata from uploaded JPEG, PNG, and WebP images.",
      "Dual runtime: full Dockerized Node.js + SQLite multi-user backend and a browser-local IndexedDB + Web Crypto PBKDF2-SHA256 engine on GitHub Pages.",
      "Built-in inline PDF/image/text previews, bookmarks, and strict uploader-only edit/delete ownership."
    ],
    stack: ["JavaScript", "Node.js", "SQLite", "IndexedDB", "Web Crypto", "Docker", "PWA"]
  },
  {
    id: "mlritm-anvaya-android",
    index: "04",
    title: "MLRITM Anvaya Student App",
    repo: "Satwik-2006/mlritm-anvaya-android",
    repoUrl: "https://github.com/Satwik-2006/mlritm-anvaya-android",
    liveUrl: "https://github.com/Satwik-2006/mlritm-anvaya-android/releases/tag/v1.0.0",
    liveLabel: "Release & APK",
    isReleaseOnly: true,
    image: "assets/project-anvaya.jpg",
    imageAlt: "Minimalist concrete campus stairs and smartphone representing the MLRITM Anvaya Android ERP client",
    year: "Dec 2026",
    language: "Kotlin",
    categories: ["featured", "android"],
    featured: true,
    shortBrief:
      "Native Android ERP client connected directly to the live MLRITM Anvaya portal over HTTPS — zero mock data, zero password storage — parsing attendance, biometric logs, timetables, CIE marks, notices, and 2026 placements.",
    highlights: [
      "Direct HTTPS portal authentication using shared CookieManager and OkHttp CookieJar (PHPSESSID) with hidden-field forwarding and WebView fallback.",
      "Dedicated native screens for Attendance %, Biometric IN/OUT logs, Period Timetables, CIE-I/II Marks, Subjects, Campus Bulletin, Placements 2026, and Daily Learning.",
      "Hardened security posture: usesCleartextTraffic=false, strict network_security_config, allowBackup=false, and passwords never written to disk.",
      "Automatically detects and remaps four dead HTTP 404 sidebar routes discovered during live portal testing."
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "OkHttp", "HTTPS", "HTML Parsing"]
  },
  {
    id: "portfolio",
    index: "05",
    title: "Developer Portfolio (Current Site)",
    repo: "Satwik-2006/Portfolio",
    repoUrl: "https://github.com/Satwik-2006/Portfolio",
    liveUrl: "https://satwik-2006.github.io/Portfolio/",
    liveLabel: "Live Site",
    year: "Dec 2026",
    language: "HTML · CSS · JS",
    categories: ["web"],
    featured: false,
    shortBrief:
      "This editorial portfolio showcasing all public GitHub projects, recruiter-focused summary, light/dark themes, responsive layout, and an interactive Gmail message composer.",
    highlights: [
      "Vanilla HTML5, CSS3 design tokens, and zero-dependency JavaScript for instant loading and full accessibility.",
      "Interactive contact composer with FormSubmit async delivery, pre-filled Gmail compose fallback, recruiter template, and clipboard helpers.",
      "Dynamic project filter tabs and keyboard-accessible technical brief modals."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "FormSubmit", "GitHub Pages"]
  },
  {
    id: "old-portfolio",
    index: "06",
    title: "Personal Portfolio (v1 Archive)",
    repo: "Satwik-2006/Satwik-2006.github.io-portfolio",
    repoUrl: "https://github.com/Satwik-2006/Satwik-2006.github.io-portfolio",
    liveUrl: "https://satwik-2006.github.io/Satwik-2006.github.io-portfolio/",
    liveLabel: "Live Site",
    year: "Jul 2026",
    language: "CSS · HTML · JS",
    categories: ["web", "archive"],
    featured: false,
    shortBrief:
      "Earlier iteration of my personal portfolio built with dark glassmorphism cards, smooth scroll animations, Club Litereise leadership history, and an academic CNN highlight.",
    highlights: [
      "Responsive single-page layout introducing education, core competencies, and contact details.",
      "Built entirely with vanilla HTML5, CSS3, and JavaScript."
    ],
    stack: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: "github-pages-root",
    index: "07",
    title: "GitHub Pages Root Domain",
    repo: "Satwik-2006/Satwik-2006.github.io",
    repoUrl: "https://github.com/Satwik-2006/Satwik-2006.github.io",
    liveUrl: "https://satwik-2006.github.io/",
    liveLabel: "Live Site",
    year: "Jul 2026",
    language: "Markdown",
    categories: ["archive"],
    featured: false,
    shortBrief:
      "Primary GitHub Pages user-site repository providing the satwik-2006.github.io root domain that hosts and namespaces all deployed project web apps.",
    highlights: [
      "Configured as the GitHub Pages root endpoint under the Satwik-2006 account."
    ],
    stack: ["GitHub Pages", "Markdown"]
  },
  {
    id: "starter-sandbox",
    index: "08",
    title: "Polyglot Starter Sandbox",
    repo: "Satwik-2006/C-Windows-System32-cmd.exe",
    repoUrl: "https://github.com/Satwik-2006/C-Windows-System32-cmd.exe",
    liveUrl: null,
    liveLabel: null,
    year: "Aug 2025",
    language: "HTML · Java · Python",
    categories: ["archive"],
    featured: false,
    shortBrief:
      "Early programming sandbox repository containing foundational starter programs in Python (1.py), Java (2.java), and HTML (3.html) marking my first GitHub commits.",
    highlights: [
      "Contains minimal starter scripts across Python, Java, and HTML created while getting started with Git and GitHub."
    ],
    stack: ["Python", "Java", "HTML"]
  }
];
