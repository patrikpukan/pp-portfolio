import type { Period, ProjectTag } from "@/content/types"
import type { ThemePreference } from "@/lib/theme"

export const locales = ["en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

type Messages = {
  meta: {
    title: (name: string) => string
    caseStudyTitle: (project: string, name: string) => string
  }
  skipToContent: string
  header: {
    tagline: string
    navLabel: string
    theme: {
      /** Accessible name before the current mode is known (server render). */
      label: string
      /** Accessible name once known: the current mode and what a click switches to. */
      state: (current: string, next: string) => string
      modes: Record<ThemePreference, string>
    }
  }
  nav: {
    intro: string
    projects: string
    about: string
    blog: string
  }
  footer: {
    copyright: (year: number, name: string) => string
  }
  common: {
    period: (period: Period) => string
    /** Joins short facts on one line, e.g. employer and place. */
    joinFacts: (parts: ReadonlyArray<string>) => string
    /** Joins a list of equal items, e.g. platforms. */
    joinList: (parts: ReadonlyArray<string>) => string
  }
  intro: {
    contact: string
    github: string
    linkedin: string
    openToWork: string
  }
  sections: {
    projects: string
    about: string
  }
  projects: {
    filterLabel: string
    all: string
    tags: Record<ProjectTag, string>
    /** Announced to screen readers when the filter changes. */
    resultCount: (count: number) => string
  }
  about: {
    experience: string
    stack: string
    education: string
    hobbies: string
  }
  caseStudy: {
    backToProjects: string
    live: string
    source: string
    facts: {
      role: string
      timeline: string
      platforms: string
      stack: string
    }
    sections: {
      problem: string
      built: string
      outcome: string
      retrospective: string
    }
    decision: string
    figure: {
      platforms: {
        android: string
        ios: string
      }
      screenPickerLabel: string
      platformPickerLabel: string
      showingScreen: (label: string) => string
      showingPlatformScreen: (platform: string, label: string) => string
      openFullSize: string
    }
    pagerLabel: string
    previous: string
    next: string
  }
  notFound: {
    title: string
    body: string
  }
}

const enPlural = new Intl.PluralRules("en")

export const messages = {
  en: {
    meta: {
      title: (name) => `${name} - Product Engineer`,
      caseStudyTitle: (project, name) => `${project} - ${name}`,
    },
    skipToContent: "Skip to content",
    header: {
      tagline: "- product engineer",
      navLabel: "Main",
      theme: {
        label: "Theme",
        state: (current, next) => `Theme: ${current}, switch to ${next}`,
        modes: { system: "system", light: "light", dark: "dark" },
      },
    },
    nav: {
      intro: "Intro",
      projects: "Projects",
      about: "About",
      blog: "Blog",
    },
    footer: {
      copyright: (year, name) => `© ${year} ${name}`,
    },
    common: {
      period: ({ from, to }) =>
        to === undefined
          ? String(from)
          : `${from} - ${to === "present" ? "now" : to}`,
      joinFacts: (parts) => parts.join(" · "),
      joinList: (parts) => parts.join(", "),
    },
    intro: {
      contact: "Get in touch",
      github: "GitHub",
      linkedin: "LinkedIn",
      openToWork: "Open to work",
    },
    sections: {
      projects: "Projects",
      about: "About",
    },
    projects: {
      filterLabel: "Filter projects",
      all: "All",
      tags: {
        web: "Web",
        mobile: "Mobile",
        cli: "CLI",
        oss: "Open source",
      },
      resultCount: (count) =>
        `${count} ${enPlural.select(count) === "one" ? "project" : "projects"}`,
    },
    about: {
      experience: "Experience",
      stack: "Stack",
      education: "Education",
      hobbies: "Outside of work",
    },
    caseStudy: {
      backToProjects: "All projects",
      live: "Live app",
      source: "Source",
      facts: {
        role: "Role",
        timeline: "Timeline",
        platforms: "Platforms",
        stack: "Stack",
      },
      sections: {
        problem: "The problem",
        built: "What I built",
        outcome: "Where it landed",
        retrospective: "What I’d do differently",
      },
      decision: "The decision I’d defend",
      figure: {
        platforms: {
          android: "Android",
          ios: "iOS",
        },
        screenPickerLabel: "Choose a screen",
        platformPickerLabel: "Choose a platform",
        showingScreen: (label) => `Showing ${label}`,
        showingPlatformScreen: (platform, label) =>
          `Showing ${platform}, ${label}`,
        openFullSize: "opens full-size image in a new tab",
      },
      pagerLabel: "More projects",
      previous: "Previous",
      next: "Next",
    },
    notFound: {
      title: "404",
      body: "The requested page could not be found.",
    },
  },
} as const satisfies Record<Locale, Messages>
