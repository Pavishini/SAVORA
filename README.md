# SAVORA – South Indian Kitchen

> *"Tradition on a plate. Flavour in every bite."*

**Live Website:** [https://pavishini.github.io/SAVORA/](https://pavishini.github.io/SAVORA/)

A complete, responsive, animated multi-page restaurant portfolio website for **SAVORA – South Indian Kitchen**, built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks).

## Technologies Used

- **HTML5** (Semantic landmarks, accessible forms, ARIA attributes, Open Graph metadata)
- **CSS3** (Custom properties, CSS Grid & Flexbox, scroll-reveal animations, reduced-motion media queries)
- **Vanilla JavaScript** (IntersectionObserver reveal choreography, live menu filtering & search, testimonial carousel, accessible modals, FAQ accordion, inline form validation)
- **Typography**: Google Fonts (`Playfair Display` for headings, `Poppins` for body copy)

## Brand Colour Palette

| Colour | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| **Turmeric Yellow** | `#FFDE42` | `rgb(255, 222, 66)` | Primary buttons, highlights, badges, accents |
| **Heritage Olive Green** | `#4C5C2D` | `rgb(76, 92, 45)` | Supporting sections, cards, secondary backgrounds |
| **Deep Banana Leaf Green** | `#313E17` | `rgb(49, 62, 23)` | Primary brand colour, sticky navbar, major bands |
| **Earthy Dark Brown** | `#1B0C0C` | `rgb(27, 12, 12)` | Primary typography, footer, high-contrast dark surfaces |

## Project Folder Structure

```text
SAVORA/
├── index.html          # Home page (Hero, Welcome, Signature Dishes, Why Choose Us, Experience, Testimonials, CTA)
├── menu.html           # Filterable & searchable menu across 5 categories + Dish Notes modal
├── about.html          # Fictional concept story, philosophy, food culture, chef profile & lightbox gallery
├── reservation.html    # Table reservation demo form with Indian phone validation, summary & FAQ accordion
├── contact.html        # Placeholder contact info, WhatsApp button, map placeholder & demo contact form
├── css/
│   └── styles.css      # Shared design system, responsive grids, cultural motifs & animations
├── js/
│   └── main.js         # Navigation, scroll progress, reveal animations, filters, carousel, modals & forms
├── assets/
│   └── images/         # Local South Indian culinary photography & SVG favicon
└── README.md
```

## Key Features

- **Global Sticky Navigation**: Active page indication, scroll progress bar, accessible mobile hamburger drawer, and keyboard Escape support.
- **Highly Animated Experience**: Staggered `IntersectionObserver` scroll reveals, subtle hero parallax, rotating botanical/kolam crest motifs, animated dish card hover lifts, and a circular scroll-progress back-to-top button—all respecting `prefers-reduced-motion: reduce`.
- **Interactive Menu (`menu.html`)**: Combined category filters (*Breakfast*, *Dosa Corner*, *South Indian Meals*, *Snacks*, *Beverages*), instant keyword search, live result count, empty-search state with reset, and an accessible **Dish Notes** modal.
- **Gallery Lightbox (`about.html`)**: Interactive 6-photo South Indian culinary & dining gallery with modal preview.
- **Form Validation (`reservation.html` & `contact.html`)**: Inline validation messages, Indian mobile number validation, past-date prevention, and clearly labeled frontend-only demo confirmation summaries.

## Running Locally

You can open `index.html` directly in a browser, or run a simple static server from the project root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Push the `SAVORA` folder contents to a GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your main branch and `/ (root)` folder, and click **Save**.
4. Your live static site is published at [https://pavishini.github.io/SAVORA/](https://pavishini.github.io/SAVORA/).

## Frontend-Only Limitations

- **Reservations & Contact Forms**: Both forms run purely in the browser for portfolio demonstration. No reservation or message is saved to a database, emailed, or sent to restaurant staff. Connect a backend API or form endpoint before using this template in production.

## Customizing Before Publishing

1. **Sample Prices**: Update the illustrative `₹` prices inside `index.html` and `menu.html`.
2. **Contact Information**: Replace the placeholder phone number, email address, street address, and sample opening hours in `contact.html` and `reservation.html`.
3. **WhatsApp Link**: Replace `919800000000` in `contact.html` (`https://wa.me/919800000000...`) with a real WhatsApp Business number.
4. **Map Embed**: Replace `.map-placeholder` in `contact.html` with a verified Google Maps or OpenStreetMap `<iframe>` embed.
5. **Story & Chef Profile**: Replace the fictional concept copy, testimonials, and fictional Chef Ananya Rao profile in `index.html` and `about.html` with real restaurant details if adapting for a live business.

## Author & Portfolio

- **Designed & Developed By:** Pavishini Karthikeyan
- **Live Site:** [pavishini.github.io/SAVORA](https://pavishini.github.io/SAVORA/)
- **GitHub Portfolio:** [github.com/Pavishini](https://github.com/Pavishini?tab=repositories)
- **LinkedIn:** [linkedin.com/in/pavishini-k](https://www.linkedin.com/in/pavishini-k)
