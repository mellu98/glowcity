# GlowCity landing

Landing page statica per GlowCity, pronta per deploy su Render come Static Site.

## File principali

- `index.html`
- `styles.css`
- `script.js`
- `assets/glowcity-logo.png`
- `render.yaml`

## Deploy su Render

Questa repo include gia `render.yaml` per una static site Render.

Se colleghi il repository a Render:

- tipo servizio: `Static Site`
- build command: incluso nel blueprint come `true`
- publish directory: inclusa nel blueprint come `./`

In alternativa puoi importare direttamente il blueprint dal repository.

## Note asset

- Il logo usato dal sito e la copia ottimizzata in `assets/glowcity-logo.png`.
- Le immagini reference della gallery arrivano da foto Unsplash scaricate in locale per evitare dipendenze esterne in produzione.
