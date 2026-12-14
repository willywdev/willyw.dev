/**
 * @typedef {Object} Project
 * @property {"werkbank" | "masterportal"} id - wählt Vorschau und Hover-Animation in Projects.astro
 * @property {{ de: string, en: string }} title
 * @property {{ de: string, en: string }} meta
 * @property {{ de: string, en: string }} [role] - eigene Rolle, wenn das Projekt nicht von mir stammt
 * @property {{ de: string, en: string }} description
 * @property {string} href
 * @property {string[]} tags
 */

// Toolzahl kommt beim Build aus der werkbank-Registry, sonst gilt der letzte bekannte Stand
let werkbankTools = 36;
try {
  const res = await fetch("https://raw.githubusercontent.com/willywdev/werkbank/main/app/tools/registry.ts", {
    signal: AbortSignal.timeout(5000),
  });
  if (res.ok) werkbankTools = (await res.text()).match(/^\s+code: '/gm)?.length || werkbankTools;
} catch {}

/** @type {Project[]} */
export const projects = [
  {
    id: "werkbank",
    title: { de: "werkbank", en: "werkbank" },
    meta: {
      de: `Open Source · ${werkbankTools} Werkzeuge · läuft im Browser`,
      en: `Open source · ${werkbankTools} tools · runs in the browser`,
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
    role: { de: "Mitwirkender", en: "Contributor" },
    description: {
      de: "Open-Source-Geoportal auf Basis von Vue und OpenLayers, ursprünglich vom LGV Hamburg entwickelt und heute von über 40 öffentlichen Institutionen getragen. Ich bin einer der Mitwirkenden und bringe regelmäßig Features und Fixes ein.",
      en: "Open-source geoportal built on Vue and OpenLayers, originally developed by LGV Hamburg and now maintained by 40+ public institutions. I'm one of its contributors and regularly add features and fixes.",
    },
    href: "https://www.masterportal.org",
    tags: ["Vue", "OpenLayers", "Open Source"],
  },
];
