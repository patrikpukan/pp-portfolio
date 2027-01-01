// Content shapes, defined once. Locale-invariant data `satisfies` these in
// src/content/*.ts; per-locale prose does the same in src/content/<locale>/.

export type Profile = {
  name: string
  initials: string
  email: string
  /** Shows the "Open to work" chip in the intro. */
  openToWork: boolean
  links: {
    github: string
    linkedin: string
    /** A separate site with its own repo (pp-blog). */
    blog: string
  }
}

/** Prose with emphasised phrases and inline code, without HTML strings. */
export type RichText = ReadonlyArray<
  string | { strong: string } | { code: string }
>

/** Years only. `to: "present"` renders as ongoing; no `to` is a single year. */
export type Period = {
  from: number
  to?: number | "present"
}

export type TimelineEntry = {
  period: Period
  title: string
  org: string
  place?: string
  note?: string
}

export type SkillGroup = {
  label: string
  items: ReadonlyArray<string>
}

export type SiteContent = {
  intro: {
    role: string
    bio: RichText
    /** Shown next to the availability chip, e.g. city and time zone. */
    facts: ReadonlyArray<string>
  }
  about: {
    lead: string
    experience: ReadonlyArray<TimelineEntry>
    skills: ReadonlyArray<SkillGroup>
    education: ReadonlyArray<TimelineEntry>
    hobbies: ReadonlyArray<RichText>
  }
}

export const projectTags = ["web", "mobile", "cli", "oss"] as const
export type ProjectTag = (typeof projectTags)[number]

/** Locale-invariant project facts; one entry per project in projects.ts. */
export type ProjectData = {
  slug: string
  name: string
  tags: ReadonlyArray<ProjectTag>
  /** null for ongoing open-source work: the card shows its tag instead. */
  period: Period | null
  stack: ReadonlyArray<string>
  platforms: ReadonlyArray<string>
  /** Mock content: not listed, linked or prerendered. Remove once it's real. */
  draft?: boolean
  /** Case-study action buttons; each one renders only when present. */
  links?: {
    live?: string
    source?: string
  }
}

export type FigureImage = {
  /** An import from src/assets, with its intrinsic size (no layout shift). */
  src: string
  width: number
  height: number
}

export type PlatformScreenshot = FigureImage & {
  alt: string
}

export type LabeledScreenshot = PlatformScreenshot & {
  label: string
}

export type PlatformScreenshotPair = {
  android: PlatformScreenshot
  ios: PlatformScreenshot
}

export type GalleryScreen = {
  id: string
  label: string
  images: PlatformScreenshotPair
  caption: string
}

/**
 * A case-study figure: a single 16:10 image (or dashed placeholder), a static
 * Android/iOS comparison, a labeled strip of phone screenshots, or an
 * interactive paired-screen gallery.
 */
export type Figure =
  | {
      kind?: "image"
      image?: FigureImage
      alt: string
      caption: string
    }
  | {
      kind: "comparison"
      images: PlatformScreenshotPair
      caption: string
    }
  | {
      kind: "phones"
      screens: readonly [LabeledScreenshot, ...ReadonlyArray<LabeledScreenshot>]
      caption: string
    }
  | {
      kind: "gallery"
      screens: readonly [GalleryScreen, ...ReadonlyArray<GalleryScreen>]
    }

export type Stat = {
  label: string
  value: string
  note: string
}

/** One block of case-study prose. */
export type ProseBlock =
  | { type: "paragraph"; text: RichText }
  | { type: "list"; items: ReadonlyArray<RichText> }
  /** "The decision I'd defend", pulled out of the flow (brief §4). */
  | { type: "decision"; paragraphs: ReadonlyArray<RichText> }
  /** Three tiles, one of them the point (brief §4). */
  | { type: "stats"; items: readonly [Stat, Stat, Stat] }
  | { type: "figure"; figure: Figure }

/** Per-locale project prose, in content/<locale>/projects/<slug>.ts. */
export type ProjectContent = {
  /** Optional homepage card title; falls back to ProjectData.name. */
  cardTitle?: string
  /** The homepage card. */
  blurb: string
  /** The case study's one sentence: the actual problem, not the category. */
  summary: string
  facts: {
    role: string
    timeline: string
  }
  /** Optional hero figure; omit for early-stage projects without screenshots yet. */
  hero?: Figure
  // The case-study sections, in the order of brief §4. Each is optional.
  problem?: ReadonlyArray<ProseBlock>
  built?: ReadonlyArray<ProseBlock>
  outcome?: ReadonlyArray<ProseBlock>
  retrospective?: ReadonlyArray<ProseBlock>
}
