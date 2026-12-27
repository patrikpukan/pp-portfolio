import androidDepartures from "@/assets/projects/metroprague-android-departures.webp"
import androidDirection from "@/assets/projects/metroprague-android-direction.webp"
import androidHome from "@/assets/projects/metroprague-android-home.webp"
import androidSearch from "@/assets/projects/metroprague-android-search.webp"
import androidSettings from "@/assets/projects/metroprague-android-settings.webp"
import iosDepartures from "@/assets/projects/metroprague-ios-departures.webp"
import iosDirection from "@/assets/projects/metroprague-ios-direction.webp"
import iosHome from "@/assets/projects/metroprague-ios-home.webp"
import iosSearch from "@/assets/projects/metroprague-ios-search.webp"
import iosSettings from "@/assets/projects/metroprague-ios-settings.webp"
import type { ProjectContent } from "../../types"

const androidSize = { width: 960, height: 2142 } as const
const iosSize = { width: 960, height: 2087 } as const

export const metroprague = {
  blurb:
    "Prague metro departures for Android and iOS. A personal app for my daily commute: saved station directions, live second-by-second countdowns, and the next train after that.",
  summary:
    "A Prague metro app I built for myself when I don’t want a full route planner — just my usual stations, the next two trains, and the exact seconds left so I know whether to run for the escalator.",
  facts: {
    role: "Personal project — product, design, Android, iOS, and the caching proxy",
    timeline: "April 2026 - now, not published to the stores yet",
  },
  hero: {
    kind: "comparison",
    images: {
      android: {
        src: androidHome,
        ...androidSize,
        alt: "MetroPrague on Android showing saved favorite directions at Hradčanská on Line A and Muzeum on Line C, each with a live minute-and-second countdown and the next departure",
      },
      ios: {
        src: iosHome,
        ...iosSize,
        alt: "MetroPrague on iOS showing the same saved favorites at Hradčanská on Line A and Muzeum on Line C in a native SwiftUI list with live countdowns",
      },
    },
    caption:
      "My daily commute stations on Android and iOS — live countdown to the next train, plus the one after it, without digging through a route planner.",
  },
  problem: [
    {
      type: "paragraph",
      text: [
        "Prague’s official PID Lítačka app is built as a full route planner. Most days I don’t need a route — I already know my station and direction. I just want to open the app, glance at my saved stations, see the next train and the one after it, and know down to the second whether I should run down the escalator or take it easy, with all the extra info out of the way.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "Keeping a live second-by-second countdown also bumps into Prague’s open-data API (Golemio), which caps each key at 20 requests per eight seconds and doesn’t allow hammering it with identical calls from lots of phones. Even for a personal project, I didn’t want to bake my API key into the apps or fire a fresh request every time I check a station.",
      ],
    },
  ],
  built: [
    {
      type: "list",
      items: [
        [
          "Two separate native apps — Kotlin with Jetpack Compose on Android, SwiftUI on iOS — instead of a cross-platform framework. I wanted each app to feel right on its own platform (Material 3 Expressive on Android, Liquid Glass and standard Apple frameworks on iOS with no third-party packages) and I wanted an excuse to learn SwiftUI properly. They stay aligned through written feature specs and shared Golemio test fixtures, at the cost of maintaining two implementations.",
        ],
        [
          "A bundled 58-station map of lines A, B, and C with a curated list of metro platform fallbacks. That way stations stay searchable before the first download, a closed or omitted station like Flora doesn’t vanish, and same-name tram stops can’t sneak in — though I’ll have to update the map myself when Prague finally opens Line D.",
        ],
        [
          "A small Cloudflare Worker in front of Golemio that keeps the API key as a secret, caches departure boards for a minute and GTFS metadata for an hour, refuses redirects so the key can’t leak, and rate-limits per IP. It only accepts the exact query strings the apps send so Cloudflare’s cache key never fragments, which keeps caching predictable at the cost of coupling URL changes to a proxy deploy.",
        ],
      ],
    },
    {
      type: "figure",
      figure: {
        kind: "gallery",
        screens: [
          {
            id: "search",
            label: "Search",
            images: {
              android: {
                src: androidSearch,
                ...androidSize,
                alt: "Android station search with All, A, B, and C line filter chips above a list of Prague metro stations",
              },
              ios: {
                src: iosSearch,
                ...iosSize,
                alt: "iOS station search with All, A, B, and C filter pills and metro line badges on the right of each row",
              },
            },
            caption:
              "Station search with line filters. Both apps fold Czech accents the same way, so typing “zlicin” still finds Zličín.",
          },
          {
            id: "direction",
            label: "Direction",
            images: {
              android: {
                src: androidDirection,
                ...androidSize,
                alt: "Android bottom sheet for Muzeum listing both directions on Line A and Line C with next-departure previews and favorite stars",
              },
              ios: {
                src: iosDirection,
                ...iosSize,
                alt: "iOS modal sheet for Muzeum listing both directions on Line A and Line C with next-departure previews and favorite stars",
              },
            },
            caption:
              "Direction picker for Muzeum. Each platform uses its own sheet and controls while sharing the same favorite identity and live previews.",
          },
          {
            id: "departures",
            label: "Departures",
            images: {
              android: {
                src: androidDepartures,
                ...androidSize,
                alt: "Android departures screen for Muzeum Line C toward Háje showing five upcoming trains with minute-and-second countdowns",
              },
              ios: {
                src: iosDepartures,
                ...iosSize,
                alt: "iOS departures screen for Muzeum Line C toward Háje showing five upcoming trains with minute-and-second countdowns",
              },
            },
            caption:
              "Upcoming trains from Muzeum toward Háje, capped at five departures and ticking down every second from the saved snapshot.",
          },
          {
            id: "settings",
            label: "Settings",
            images: {
              android: {
                src: androidSettings,
                ...androidSize,
                alt: "Android settings screen showing theme, in-app language selection, app version 1.0.0, and a Metro data card with 58 stations, 905 saved departures, and a Reload data button",
              },
              ios: {
                src: iosSettings,
                ...iosSize,
                alt: "iOS settings form showing theme, a Metro data section with 58 stations, 906 saved departures, and Reload data, plus changelog and version 1.0.0",
              },
            },
            caption:
              "Sync status and preferences. Both apps spell out the five-minute expiry rule; Android adds an in-app language picker, while iOS leaves language to system Settings.",
          },
        ],
      },
    },
    {
      type: "decision",
      paragraphs: [
        [
          "I store ",
          { strong: "one complete snapshot of departure times" },
          " on the phone and let the device tick the seconds locally. Opening Home is instant, and a refresh only swaps the saved file once every request succeeds — if a reload fails or gets cut short, the previous complete snapshot stays untouched.",
        ],
        [
          "I picked this over fetching a fresh board on demand every time I open a station. It downloads more data up front and saved times can drift over time, so both apps draw a hard line at five minutes: once a board gets older than that, the countdown disappears and asks for a reload instead of pretending to be live.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: [
        "I skipped cross-platform UI toolkits like React Native or Flutter for the same reason I started the project: I wanted to work directly with the native toolchains without fighting platform navigation, typography, or accessibility idioms. Sharing specs and JSON fixtures instead of UI code gave me parity on the rules that matter without forcing both apps to look or ship in lockstep.",
      ],
    },
  ],
  outcome: [
    {
      type: "stats",
      items: [
        {
          label: "Metro stations",
          value: "58",
          note: "across lines A, B and C",
        },
        {
          label: "Automated tests",
          value: "368",
          note: "Android, iOS and the proxy",
        },
        {
          label: "Countdown cutoff",
          value: "5 min",
          note: "after the last refresh",
        },
      ],
    },
    {
      type: "paragraph",
      text: [
        "The last number is the one that matters most to me. If I’m deciding whether to sprint for the escalator, I’d rather see a prompt to reload than trust a countdown that went stale ten minutes ago. Five minutes is a rule I picked for my own commute — neither app is on the stores yet, so it hasn’t been tested against anyone else’s habits.",
      ],
    },
  ],
  retrospective: [
    {
      type: "paragraph",
      text: [
        "I’d set up the Cloudflare Worker before starting the iOS app. I began by calling Golemio straight from Android to get something working fast, which meant going back and migrating both clients once I moved the key behind the proxy.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "I’d also run clock-change edge cases on both platforms at the same time. iOS now spaces automatic reloads using a monotonic clock so changing the device time can’t stall refreshes, while Android still leans on the phone’s wall clock — a quiet gap that’s easy to miss when two native codebases evolve separately.",
      ],
    },
  ],
} as const satisfies ProjectContent
