# GEN-Z Technical Challenge

A modern, accessible React showcase demonstrating advanced frontend development skills with interactive components, responsive design, and pixel-perfect attention to detail.

## 🎯 Project Overview

This project meets all technical challenge requirements by implementing:

- **Modern Tech Stack**: React 19, TypeScript, Vite, Framer Motion
- **Responsive Design**: Mobile-first approach with fluid layouts
- **Accessibility**: WCAG AA compliant with semantic HTML and ARIA attributes
- **Interactive Components**: Modal, Carousel, Expandable Cards, Mobile Menu
- **Clean Code**: Well-commented, organized, and maintainable
- **Performance**: Optimized with React.memo, lazy loading considerations

## 🚀 Technologies Used

- **React 19** - Latest React with functional components and hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Framer Motion** - Smooth, hardware-accelerated animations
- **CSS3** - Modern CSS with custom properties and Grid/Flexbox
- **ESLint & Prettier** - Code quality and formatting

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ and npm

### Install Dependencies

```bash
cd gen-z-challenge
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

### Format Code

```bash
npm run format
```

## 📁 Project Structure

```
gen-z-challenge/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.tsx          # Responsive nav with hamburger menu
│   │   │   └── Navbar.css
│   │   ├── Hero/
│   │   │   ├── Hero.tsx            # Hero section with CTA
│   │   │   └── Hero.css
│   │   ├── Features/
│   │   │   ├── Features.tsx        # Features grid container
│   │   │   ├── FeatureCard.tsx     # Expandable feature cards
│   │   │   └── Features.css
│   │   ├── Carousel/
│   │   │   ├── Carousel.tsx        # Accessible carousel with keyboard nav
│   │   │   └── Carousel.css
│   │   ├── Modal/
│   │   │   ├── ContactModal.tsx    # Contact form modal with validation
│   │   │   └── ContactModal.css
│   │   └── Footer/
│   │       ├── Footer.tsx          # Site footer
│   │       └── Footer.css
│   ├── hooks/
│   │   ├── useToggle.ts            # Boolean state management
│   │   ├── useFetch.ts             # Async fetch operations
│   │   └── useFocusTrap.ts         # Focus trap for modals/menus
│   ├── utils/
│   │   └── validators.ts           # Form validation functions
│   ├── pages/
│   │   └── Landing.tsx             # Main landing page
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── public/
├── index.html                      # HTML with SEO meta tags
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
├── .prettierrc
├── README.md
└── FINAL-REPORT.md
```

## 🎨 Key Features & Interactive Components

### 1. Responsive Navbar (`src/components/Navbar/`)
- Sticky positioning on desktop
- Hamburger menu on mobile with smooth slide-in animation
- Focus trap when menu is open
- Keyboard accessible (ESC to close)
- ARIA attributes for screen readers

### 2. Hero Section (`src/components/Hero/`)
- Eye-catching headline with gradient text
- Animated background shapes
- CTA button opens contact modal
- Responsive typography and layout

### 3. Feature Cards (`src/components/Features/`)
- Grid of 4 interactive cards
- Hover elevation effect on desktop
- Expandable accordion for additional details
- Keyboard accessible (Enter/Space to toggle)
- Staggered entrance animations

### 4. Accessible Carousel (`src/components/Carousel/`)
- 3 slides with smooth transitions
- Previous/Next navigation buttons
- Slide indicators
- Keyboard navigation (Arrow keys)
- Touch swipe support
- ARIA live region for screen reader announcements

### 5. Contact Form Modal (`src/components/Modal/`)
- Form with Name, Email, Subject (select), Message fields
- Client-side validation with inline error messages
- Submits to JSONPlaceholder mock API
- Success/failure feedback
- Focus trap and ESC to close
- ARIA dialog attributes

### 6. Footer (`src/components/Footer/`)
- Social media links (stubs)
- Sitemap navigation
- Copyright information
- Responsive grid layout

## ♿ Accessibility Highlights

- **Semantic HTML**: Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **ARIA Attributes**: `aria-label`, `aria-expanded`, `aria-controls`, `role="dialog"`, etc.
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Focus Management**: Visible focus states, focus trap in modal/menu
- **Color Contrast**: WCAG AA compliant (tested)
- **Screen Reader Support**: Descriptive labels and live regions
- **Skip Link**: "Skip to main content" for keyboard users

## 🔍 SEO Implementation

- Semantic HTML structure
- Meta tags: title, description, Open Graph
- `lang` attribute on `<html>`
- Logical heading hierarchy (single `<h1>`)
- Descriptive alt text for images/SVGs

## ⚡ Performance Optimizations

- **Vite**: Fast builds and HMR
- **React.memo**: Memoized components where beneficial
- **Framer Motion**: Hardware-accelerated animations
- **Code Splitting**: Vite handles automatic code splitting
- **Optimized Assets**: SVG icons instead of images

## 🎨 Design Philosophy

This project uses a modern, accessible design with a focus on:

- **Pixel-perfect attention to detail**: No unnecessary styles, no unnecessary pixels
- **Accessibility**: WCAG AA compliant with semantic HTML and ARIA attributes
- **Responsive design**: Mobile-first approach with fluid layouts
- **Interactive components**: Modal, Carousel, Expandable Cards, Mobile Menu
- **Performance**: Optimized with React.memo, lazy loading considerations
- **Clean code**: Well-commented, organized, and maintainable
- **Custom Animations**: Floating background shapes, staggered entrances
- **Distinctive Layout**: Asymmetric grids, gradient borders, rounded cards
- **Thoughtful Typography**: Clamp-based responsive sizing
- **Warm Neutrals**: Off-white background with warm brown text

## 🧪 Testing Interactive Features

1. **Navbar**: Resize browser to see hamburger menu. Click to open/close. Press ESC to close.
2. **Hero CTA**: Click "Get In Touch" to open contact modal.
3. **Feature Cards**: Click "Learn More" on any card to expand details.
4. **Carousel**: Use arrow buttons, keyboard arrows, or swipe on touch devices.
5. **Contact Form**: Submit with empty fields to see validation. Fill correctly to see success.

## 📝 Notes & Trade-offs

- **No Router**: Single-page app doesn't require React Router
- **Mock API**: Uses JSONPlaceholder for form submission demo
- **Framer Motion**: Adds ~50KB but provides superior animation DX
- **CSS Approach**: Component-scoped CSS files for simplicity

## 🌐 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled

## 📄 License

This is a technical challenge project for demonstration purposes.

---

**Built for the GEN-Z Advancement Network U Technical Challenge**
