# Astro i18n domains: `getAbsoluteLocaleUrl()` reproduction

1. `npm install`
2. `npm run build`
3. `npm start` and open http://localhost:4321/

The page prints `getAbsoluteLocaleUrl('de', 'demo')` and `getAbsoluteLocaleUrl('de', 'design/logo')`.
The production server renders `https://example.de/mo/` and `https://example.de/sign/logo/`.
`npm run dev` renders `https://example.de/demo/` and `https://example.de/design/logo/`.
