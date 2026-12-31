import type { ProjectData } from "./types"

// Locale-invariant project data, in display order. Slugs are URLs: keep
// them stable (brief §9).
export const projects = [
  {
    slug: "aukcieholubov",
    name: "Aukcieholubov.sk",
    draft: false,
    tags: ["web"],
    period: { from: 2026, to: "present" },
    stack: [
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "shadcn",
      "PostgreSQL",
      "Drizzle",
      "pg-boss",
      "Better Auth",
      "Docker",
      "Cloudflare R2",
      "Amazon SES",
    ],
    platforms: ["Web"],
    links: { live: "https://aukcieholubov.sk" },
  },
  {
    slug: "metroprague",
    name: "MetroPrague",
    draft: false,
    tags: ["mobile", "oss"],
    period: { from: 2026, to: "present" },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Swift",
      "SwiftUI",
      "Cloudflare Workers",
    ],
    platforms: ["Android", "iOS"],
    links: { source: "https://github.com/patrikpukan/MetroPrague" },
  },
  {
    slug: "prettifymusic",
    name: "PrettifyMusic",
    draft: false,
    tags: ["mobile", "oss"],
    period: { from: 2026, to: "present" },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3 Expressive",
      "Hilt",
      "Spotify SDK",
    ],
    platforms: ["Android"],
    links: { source: "https://github.com/patrikpukan/PrettifyMusic" },
  },
  {
    slug: "ux-thesis-app",
    name: "UX Reviewer",
    draft: false,
    tags: ["web", "cli"],
    period: { from: 2025, to: 2026 },
    stack: [
      "Python",
      "FastAPI",
      "Playwright",
      "Pydantic",
      "SQLite",
      "React",
      "TypeScript",
      "TanStack",
    ],
    platforms: ["Web", "CLI"],
  },
  {
    slug: "financial-scoring",
    name: "Financial Scoring Application",
    draft: false,
    tags: ["web"],
    period: { from: 2023, to: 2026 },
    stack: [
      "React",
      "Vite",
      "MUI",
      "TanStack",
      "FastAPI",
      "Cosmos DB",
      "Azure AKS",
      "Terraform",
      "Argo CD",
    ],
    platforms: ["Web"],
  },
  {
    slug: "ledgerly",
    draft: true,
    name: "Ledgerly",
    tags: ["web", "mobile"],
    period: { from: 2024, to: "present" },
    stack: ["TanStack Start", "React Native", "tRPC", "SQLite", "Drizzle"],
    platforms: ["Web", "iOS", "Android"],
    links: { live: "#", source: "#" },
  },
  {
    slug: "northwind-ops",
    draft: true,
    name: "Northwind Ops",
    tags: ["web"],
    period: { from: 2023, to: 2024 },
    stack: ["Next.js", "PostgreSQL", "Prisma", "shadcn/ui"],
    platforms: ["Web"],
  },
  {
    slug: "trailhead",
    draft: true,
    name: "Trailhead",
    tags: ["mobile"],
    period: { from: 2023 },
    stack: ["Expo", "Kotlin", "MapLibre", "WatermelonDB"],
    platforms: ["iOS", "Android"],
    links: { live: "#", source: "#" },
  },
  {
    slug: "use-form-state",
    draft: true,
    name: "use-form-state",
    tags: ["oss", "web"],
    period: null,
    stack: ["TypeScript", "Zod", "Vitest"],
    platforms: ["npm"],
    links: { source: "#" },
  },
] as const satisfies ReadonlyArray<ProjectData>

export type ProjectSlug = (typeof projects)[number]["slug"]

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

/** What visitors see: every project that isn't a draft. */
export const publishedProjects: ReadonlyArray<(typeof projects)[number]> =
  projects.filter((project) => !project.draft)

/**
 * The previous and next published project, wrapping around at either end.
 * null when there is no other project to go to.
 */
export function projectNeighbours(slug: ProjectSlug) {
  const index = publishedProjects.findIndex((project) => project.slug === slug)
  const count = publishedProjects.length
  if (index === -1 || count < 2) return null
  return {
    previous: publishedProjects[(index - 1 + count) % count],
    next: publishedProjects[(index + 1) % count],
  }
}
