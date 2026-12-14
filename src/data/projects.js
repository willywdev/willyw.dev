/**
 * @typedef {Object} Project
 * @property {"werkbank" | "masterportal"} id - wählt Vorschau und Hover-Animation in Projects.astro
 * @property {{ de: string, en: string }} title
 * @property {{ de: string, en: string }} meta
 * @property {{ de: string, en: string }} description
 * @property {string} href
 * @property {string[]} tags
 */

/** @type {Project[]} */
export const projects = [
  {
    id: "werkbank",
    title: { de: "werkbank", en: "werkbank" },
    meta: {
      de: "Open Source · 21 Werkzeuge · läuft im Browser",
      en: "Open source · 21 tools · runs in the browser",
    },
    description: {
      de: "Kleine Alltagswerkzeuge für Entwickler und alle, die mit Daten arbeiten: Generatoren, Encoder, Konverter, Rechner und zwei Kartenwerkzeuge. Alles läuft im Browser, ohne Backend, ohne Konto, ohne Tracking.",
      en: "Small everyday tools for developers and anyone who works with data: generators, encoders, converters, calculators and two map tools. Everything runs in the browser, with no backend, no account and no tracking.",
    },
    href: "https://willywdev.github.io/werkbank/",
    tags: ["Nuxt", "Vue", "TypeScript", "Leaflet"],
  },
  {
    id: "masterportal",
    title: { de: "Masterportal", en: "Masterportal" },
    meta: { de: "Open Source · Geoportal", en: "Open source · geoportal" },
    description: {
      de: "Open-Source-Geoportal auf Basis von Vue und OpenLayers, getragen von über 40 öffentlichen Institutionen. Ich committe regelmäßig und erweitere das Framework.",
      en: "Open-source geoportal built on Vue and OpenLayers, maintained by 40+ public institutions. I contribute to and extend the framework regularly.",
    },
    href: "https://www.masterportal.org",
    tags: ["Vue", "OpenLayers", "Open Source"],
  },
];
