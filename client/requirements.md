## Packages
react-pdf | Renders PDF files directly in React
framer-motion | For smooth, premium page transitions and micro-interactions
usehooks-ts | For debounced values to avoid spamming progress updates

## Notes
- `react-pdf` requires setting up a worker. We use the CDN approach in the Reader component to ensure it loads reliably without complex bundler configuration.
- The aesthetic relies on warm, sepia-toned colors to reduce eye strain, mimicking a premium e-reader experience.
- Tailwind config already supports `font-sans` and `font-serif` mapped to CSS variables, which we define in index.css.
