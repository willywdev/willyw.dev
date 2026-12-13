/**
 * @typedef {Object} Skill
 * @property {string} name
 * @property {string} icon
 * @property {string} color - Tailwind-Klasse mit der Markenfarbe (als fester String, damit Tailwind sie findet)
 * @property {boolean} [core] - täglich im Einsatz, wird hervorgehoben
 */

/**
 * @typedef {Object} SkillGroup
 * @property {string} titleKey
 * @property {Skill[]} items
 */

/** @type {SkillGroup[]} */
export const skillGroups = [
  { titleKey: "skills.group.languages", items: [
    { core: true, name: "JavaScript", icon: "simple-icons:javascript", color: "text-[#f7df1e]" },
    { core: true, name: "TypeScript", icon: "simple-icons:typescript", color: "text-[#3178c6]" },
    { name: "Rust", icon: "simple-icons:rust", color: "text-[#ffffff]" },
    { name: "Go", icon: "simple-icons:go", color: "text-[#00add8]" },
    { name: "Python", icon: "simple-icons:python", color: "text-[#4b8bbe]" },
    { name: "Dart", icon: "simple-icons:dart", color: "text-[#40c4ff]" },
  ]},
  { titleKey: "skills.group.frontend", items: [
    { core: true, name: "Vue", icon: "simple-icons:vuedotjs", color: "text-[#42b883]" },
    { name: "Nuxt", icon: "simple-icons:nuxt", color: "text-[#00dc82]" },
    { name: "React", icon: "simple-icons:react", color: "text-[#61dafb]" },
    { name: "Astro", icon: "simple-icons:astro", color: "text-[#ffffff]" },
    { name: "Tailwind", icon: "simple-icons:tailwindcss", color: "text-[#38bdf8]" },
  ]},
  { titleKey: "skills.group.backend", items: [
    { core: true, name: "Node.js", icon: "simple-icons:nodedotjs", color: "text-[#5fa04e]" },
    { name: "Bun", icon: "simple-icons:bun", color: "text-[#fbf0df]" },
    { name: "Nest.js", icon: "simple-icons:nestjs", color: "text-[#e0234e]" },
    { name: "Gin", icon: "simple-icons:gin", color: "text-[#008ecf]" },
    { name: "gRPC", icon: "lucide:network", color: "text-[#bcbec5]" },
  ]},
  { titleKey: "skills.group.data", items: [
    { name: "PostgreSQL", icon: "simple-icons:postgresql", color: "text-[#6b9bd8]" },
    { name: "PostGIS", icon: "lucide:database", color: "text-[#bcbec5]" },
    { name: "Redis", icon: "simple-icons:redis", color: "text-[#ff4438]" },
    { name: "Prisma", icon: "simple-icons:prisma", color: "text-[#ffffff]" },
  ]},
  { titleKey: "skills.group.crossplatform", items: [
    { name: "Flutter", icon: "simple-icons:flutter", color: "text-[#54c5f8]" },
    { name: "Tauri", icon: "simple-icons:tauri", color: "text-[#ffc131]" },
    { name: "Electron", icon: "simple-icons:electron", color: "text-[#9feaf9]" },
  ]},
  { titleKey: "skills.group.geo", items: [
    { name: "Leaflet", icon: "simple-icons:leaflet", color: "text-[#199900]" },
    { core: true, name: "OpenLayers", icon: "simple-icons:openlayers", color: "text-[#4fb3bf]" },
    { name: "Mapbox", icon: "simple-icons:mapbox", color: "text-[#6f88ff]" },
    { name: "GeoServer", icon: "lucide:server", color: "text-[#bcbec5]" },
  ]},
  { titleKey: "skills.group.devops", items: [
    { name: "Docker", icon: "simple-icons:docker", color: "text-[#2496ed]" },
    { name: "Kubernetes", icon: "simple-icons:kubernetes", color: "text-[#5c8ff0]" },
    { name: "Helm", icon: "simple-icons:helm", color: "text-[#4f9fd6]" },
    { name: "ArgoCD", icon: "simple-icons:argo", color: "text-[#ef7b4d]" },
    { name: "GitHub Actions", icon: "simple-icons:githubactions", color: "text-[#2088ff]" },
    { name: "Hetzner", icon: "simple-icons:hetzner", color: "text-[#f0384f]" },
  ]},
  { titleKey: "skills.group.security", items: [
    { name: "OAuth", icon: "lucide:key-round", color: "text-[#bcbec5]" },
    { name: "Keycloak", icon: "simple-icons:keycloak", color: "text-[#ffffff]" },
    { name: "JWT", icon: "simple-icons:jsonwebtokens", color: "text-[#ffffff]" },
  ]},
];
