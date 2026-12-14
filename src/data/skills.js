/**
 * @typedef {Object} Skill
 * @property {string} name
 * @property {boolean} [core] - täglich im Einsatz, in der Legende als gefüllter Punkt
 */

/**
 * @typedef {Object} SkillGroup
 * @property {string} titleKey
 * @property {Skill[]} items
 */

/** @type {SkillGroup[]} */
export const skillGroups = [
  { titleKey: "skills.group.languages", items: [
    { core: true, name: "JavaScript" },
    { core: true, name: "TypeScript" },
    { name: "Rust" },
    { name: "Go" },
    { name: "Python" },
    { name: "Dart" },
  ]},
  { titleKey: "skills.group.frontend", items: [
    { core: true, name: "Vue" },
    { name: "Nuxt" },
    { name: "React" },
    { name: "Astro" },
    { name: "Tailwind" },
  ]},
  { titleKey: "skills.group.backend", items: [
    { core: true, name: "Node.js" },
    { name: "Bun" },
    { name: "Nest.js" },
    { name: "Gin" },
    { name: "gRPC" },
  ]},
  { titleKey: "skills.group.geo", items: [
    { core: true, name: "OpenLayers" },
    { name: "Leaflet" },
    { name: "Mapbox" },
    { name: "GeoServer" },
  ]},
  { titleKey: "skills.group.data", items: [
    { name: "PostgreSQL" },
    { name: "PostGIS" },
    { name: "Redis" },
    { name: "Prisma" },
  ]},
  { titleKey: "skills.group.crossplatform", items: [
    { name: "Flutter" },
    { name: "Tauri" },
    { name: "Electron" },
  ]},
  { titleKey: "skills.group.devops", items: [
    { core: true, name: "Docker" },
    { name: "Kubernetes" },
    { name: "Helm" },
    { core: true, name: "ArgoCD" },
    { core: true, name: "GitHub Actions" },
    { name: "Hetzner" },
  ]},
  { titleKey: "skills.group.security", items: [
    { name: "OAuth" },
    { name: "Keycloak" },
    { name: "JWT" },
  ]},
];
