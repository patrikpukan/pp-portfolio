import androidHome from "@/assets/projects/prettifymusic-android-home.webp"
import androidLibrary from "@/assets/projects/prettifymusic-android-library.webp"
import androidNowPlaying from "@/assets/projects/prettifymusic-android-now-playing.webp"
import androidSearch from "@/assets/projects/prettifymusic-android-search.webp"
import type { ProjectContent } from "../../types"

const androidSize = { width: 960, height: 2142 } as const

export const prettifymusic = {
  blurb:
    "A Material 3 Expressive Android client on top of Spotify playback. Built to see how far Android’s newest design system can go on the music app I use every day.",
  summary:
    "An experimental Android frontend for Spotify playback — a real-app playground for testing Material 3 Expressive’s motion, shapes, and components instead of a toy demo.",
  facts: {
    role: "Personal project — product, design, and Android",
    timeline: "December 2026 - now, early prototype (Android first; iOS later)",
  },
  hero: {
    kind: "phones",
    screens: [
      {
        src: androidHome,
        ...androidSize,
        label: "Home",
        alt: "PrettifyMusic early demo Home screen on Android showing connected All, Music, and Podcasts filter buttons, a quick-access playlist grid, a Picked for you Daily Mix card with a split Play mix button, and a docked mini-player",
      },
      {
        src: androidNowPlaying,
        ...androidSize,
        label: "Now Playing",
        alt: "PrettifyMusic early demo Now Playing screen on Android showing uncropped square artwork for Amber Crossing by Velvet Meridian, artwork-tinted surface colors, playback transport controls, a floating utility toolbar, and an Open in Spotify pill",
      },
    ],
    caption:
      "Early Android demo with fictional catalog data — Home and Now Playing with Material 3 Expressive controls, artwork-tinted surfaces, and uncropped square covers.",
  },
  problem: [
    {
      type: "paragraph",
      text: [
        "I wanted to see what Material 3 Expressive actually feels like in a real app — spring physics, shape-morphing controls, wavy progress bars, and dynamic color — and Spotify is the music app I open every day. Building an alternative interface on top of it felt like a much better test than a throwaway sample screen.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "Spotify’s own app still plays the audio in the background while PrettifyMusic controls it through the SDK. That comes with real design and platform constraints: album covers have to stay uncropped with plain corners (ruling out shape-masked artwork), metadata cannot be stored in a local database, and Personal-tier Spotify apps are limited to a handful of test users.",
      ],
    },
  ],
  built: [
    {
      type: "list",
      items: [
        [
          "A four-screen Material 3 Expressive shell — Home, Search, Your Library, and Now Playing — anchored by a persistent ",
          { code: "ShortNavigationBar" },
          " and a docked mini-player. It leans into ",
          { code: "MotionScheme.expressive()" },
          ", wavy seek bars, connected filter button groups, segmented lists, and artwork-tinted dynamic surfaces while keeping album covers strictly uncropped with 4 dp corners.",
        ],
        [
          "A dual Spotify integration: Spotify App Remote handles live playback control and player state through the installed Spotify app, while Spotify Auth with PKCE (no client secret) and the Web API power feeds, search, library management, and device switching.",
        ],
        [
          "A two-module Android split (",
          { code: ":app" },
          " and ",
          { code: ":core" },
          ") so Compose screens never see Spotify SDK types, paired with a fictional in-memory demo catalog that kicks in automatically when signed out or running tests.",
        ],
      ],
    },
    {
      type: "figure",
      figure: {
        kind: "phones",
        screens: [
          {
            src: androidSearch,
            ...androidSize,
            label: "Search",
            alt: "PrettifyMusic early demo Search screen on Android with a search bar, recent searches in a segmented list, and a Browse all genre grid using expressive shaped emblems",
          },
          {
            src: androidLibrary,
            ...androidSize,
            label: "Your Library",
            alt: "PrettifyMusic early demo Your Library screen on Android with connected Playlists, Artists, Albums, and Downloaded filters, a Recents sort toggle, and pinned and library playlists in segmented lists",
          },
        ],
        caption:
          "Early Android demo — Search and Your Library using segmented lists, connected filter buttons, expressive category emblems, and the persistent mini-player.",
      },
    },
    {
      type: "decision",
      paragraphs: [
        [
          "I kept all Spotify SDK and Web API code behind ",
          { strong: "hybrid repositories in a separate core module" },
          ", falling back to a fictional in-memory catalog whenever the user isn’t signed in. Because Spotify’s terms prohibit committing real track metadata or artwork and App Remote requires the official app on a device, live calls alone would slow down UI work and break CI.",
        ],
        [
          "The tradeoff is maintaining demo repositories alongside the live Spotify ones and mapping SDK models into domain types. Wiring the Spotify SDK straight into ViewModels would have been faster at first, but every Compose preview and test would have depended on a live session.",
        ],
      ],
    },
  ],
} as const satisfies ProjectContent
