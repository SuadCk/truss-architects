# TRUSS ARCHITECTS - Premium Portfolio Website

A high-end, luxury architecture and construction portfolio website built for **TRUSS ARCHITECTS**. Designed with clean grids, brutalist concrete notes, warm bronze-gold accents, and premium typography.

## Features
- **Interactive Commissions Grid**: Dynamic search bar and category tabs (All, Residential, Commercial, Interior, Villa).
- **Lightbox Preview**: Desktop and mobile responsive fullscreen slide gallery with keyboard/navigation controls.
- **Dynamic Stat Counters**: Viewport-triggered scroll counters that count up to company stats.
- **Seamless Page Loop**: Dynamic project detail layouts ending in a "Next Commission" scroll trigger.
- **Responsive Layouts**: Desktop vertical split tabs for services and mobile-friendly sliding accordions.
- **Client Form Validation**: Custom form checks with input validation and loading success indicators.
- **Full SEO & Rich Snippets**: Integrated Open Graph, meta descriptions, and Google Search JSON-LD Schema markup.

## Technology Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (configured via `@tailwindcss/vite` and CSS variables)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM (v7)

## Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation
1. Extract the ZIP package.
2. Navigate to the project root directory:
   ```bash
   cd truss-architects
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the Vite hot-reloading development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### Production Build
To compile and bundle assets for production deployment:
```bash
npm run build
```
This generates optimized HTML, CSS, and JS bundle files in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## Deployment
The compiled `dist/` folder is ready to deploy directly on static hosting providers:
- **Netlify**: Drag and drop the `dist/` directory or link your repository.
- **Vercel**: Deploy using `vercel` CLI or Git integration.
- **Hostinger / cPanel**: Upload the contents of the `dist/` directory to your `public_html` root.
