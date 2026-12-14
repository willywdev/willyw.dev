# willyw.dev

Meine private Homepage. Astro, Tailwind, statisch gebaut und auf Vercel gehostet.

## Lokal starten

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # Ausgabe in dist/ bzw. .vercel/output/
```

## Wo was liegt

- `src/data/`: Projekte, Skills, Downloads und Seiten-Metadaten
- `src/i18n/ui.js`: alle Texte auf Deutsch und Englisch
- `src/components/sections/`: die einzelnen Abschnitte der Startseite
- `scripts/`: Generatoren für Favicons, OG-Bild, den Höhenlinien-Hintergrund der 404-Seite (`public/topo.svg`) und die Karten auf der Startseite (`src/data/maps/`). Die nötigen Pakete stehen jeweils oben im Skript, sie sind bewusst keine Projekt-Abhängigkeiten.

Security-Header und Content-Security-Policy werden in `astro.config.mjs` gesetzt.
