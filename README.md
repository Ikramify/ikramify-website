# IkramiFy — Company Website

Official company website of **IkramiFy**, an AI products & automation studio founded by Ikramullah Soomro (Islamabad, Pakistan). The site presents our services, live products, pricing, and a direct client contact form.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home — hero, services, featured work, stats, process, FAQ |
| `services.html` | DevOps, Python, AI Automation, Web Apps, WhatsApp Automation, Support |
| `work.html` | Live products: Crewly, BolKar, ShopAI, Vehicle Fine Checker, CV Analyzer, Merit Calculator |
| `about.html` | Studio story, founder profile, values |
| `pricing.html` | Starting prices, payment terms, FAQ |
| `contact.html` | Direct project enquiry form + WhatsApp fallback |

Shared assets live in `assets/styles.css` and `assets/app.js`. Brand logo: `logo.png` / `logo.svg` (navy `#0E1E42`, gold `#C9A227`, cream `#FAF3E3`).

## Features

- Clean white human-made design, blue #0056D2 primary, IkramiFy navy/gold logo, Inter type
- Search-style hero, category chips, course-card style services and projects, trusted strip, FAQ
- Fully responsive with mobile hamburger navigation, sticky header, scroll progress and back-to-top
- Accessible: skip link, focus states, ARIA labels, `prefers-reduced-motion` support
- Contact form submits directly (no visitor login) via FlowForm to `ikramifystudio@gmail.com`, with an 8-second timeout and a WhatsApp fallback that prefills the full enquiry

## Contact Form

The form on `contact.html` POSTs JSON (`name`, `email`, `service`, `budget`, `subject`, `message`) to:

```
https://flowform.to/ikramifystudio@gmail.com
```

Success is shown only when the response returns `success: true`. On any failure the visitor keeps their typed message and can send it via the WhatsApp button (`https://wa.me/923010226151`) or email.

## Run Locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Static site — deploy the contents of this folder to GitHub Pages (branch `main`, root) or any static host.

## Contact

- **Founder:** Ikramullah Soomro — DevOps Engineer @ IkramiFy
- **Email:** ikramifystudio@gmail.com
- **WhatsApp:** https://wa.me/923010226151
- **LinkedIn:** https://www.linkedin.com/in/ikramullah-soomro/
- **GitHub:** https://github.com/Ikramify
- **Behance:** https://www.behance.net/ikramiFy
- **Portfolio:** https://linktr.ee/ikramportfolio

Order a project or hire the studio through the contact page — we reply within 1–2 business days.
