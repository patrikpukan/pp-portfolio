// @vitest-environment jsdom
import { afterEach, describe, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import type { Figure as FigureValue } from "@/content/types"
import { Figure } from "./figure"

vi.mock("@/i18n/use-messages", async () => {
  const { defaultLocale, messages } = await import("@/i18n/messages")
  return {
    useLocale: () => defaultLocale,
    useMessages: () => messages[defaultLocale],
  }
})

afterEach(cleanup)

const comparisonFigure: FigureValue = {
  kind: "comparison",
  images: {
    android: {
      src: "/android-home.webp",
      width: 960,
      height: 2142,
      alt: "Android home screen",
    },
    ios: {
      src: "/ios-home.webp",
      width: 960,
      height: 2087,
      alt: "iOS home screen",
    },
  },
  caption: "Home on both platforms.",
}

const galleryFigure: FigureValue = {
  kind: "gallery",
  screens: [
    {
      id: "search",
      label: "Search",
      images: {
        android: {
          src: "/android-search.webp",
          width: 960,
          height: 2142,
          alt: "Android search screen",
        },
        ios: {
          src: "/ios-search.webp",
          width: 960,
          height: 2087,
          alt: "iOS search screen",
        },
      },
      caption: "Search caption.",
    },
    {
      id: "departures",
      label: "Departures",
      images: {
        android: {
          src: "/android-departures.webp",
          width: 960,
          height: 2142,
          alt: "Android departures screen",
        },
        ios: {
          src: "/ios-departures.webp",
          width: 960,
          height: 2087,
          alt: "iOS departures screen",
        },
      },
      caption: "Departures caption.",
    },
  ],
}

const phonesFigure: FigureValue = {
  kind: "phones",
  screens: [
    {
      src: "/android-home.webp",
      width: 960,
      height: 2142,
      alt: "Early demo home screen",
      label: "Home",
    },
    {
      src: "/android-now-playing.webp",
      width: 960,
      height: 2142,
      alt: "Early demo now playing screen",
      label: "Now Playing",
    },
  ],
  caption: "Early Android demo screens.",
}

describe("Figure", () => {
  test("renders a paired Android and iOS comparison with full-size links", () => {
    render(<Figure figure={comparisonFigure} eager />)

    const androidImg = screen.getByAltText("Android home screen")
    const iosImg = screen.getByAltText("iOS home screen")
    expect(androidImg.getAttribute("loading")).toBe("eager")
    expect(iosImg.getAttribute("loading")).toBe("eager")
    expect(androidImg.closest("a")?.getAttribute("href")).toBe(
      "/android-home.webp"
    )
    expect(iosImg.closest("a")?.getAttribute("href")).toBe("/ios-home.webp")
    expect(screen.getByText("Home on both platforms.")).toBeTruthy()
  })

  test("renders a labeled strip of phone screenshots with full-size links", () => {
    render(<Figure figure={phonesFigure} />)

    const homeImg = screen.getByAltText("Early demo home screen")
    const nowPlayingImg = screen.getByAltText("Early demo now playing screen")
    expect(homeImg.getAttribute("loading")).toBe("lazy")
    expect(nowPlayingImg.getAttribute("loading")).toBe("lazy")
    expect(homeImg.closest("a")?.getAttribute("href")).toBe(
      "/android-home.webp"
    )
    expect(nowPlayingImg.closest("a")?.getAttribute("href")).toBe(
      "/android-now-playing.webp"
    )
    expect(screen.getByText("Home")).toBeTruthy()
    expect(screen.getByText("Now Playing")).toBeTruthy()
    expect(screen.getByText("Early Android demo screens.")).toBeTruthy()
  })

  test("switches gallery screens and preserves the selected platform", () => {
    const { container } = render(<Figure figure={galleryFigure} />)

    expect(screen.getByAltText("Android search screen")).toBeTruthy()
    expect(screen.getByText("Search caption.")).toBeTruthy()

    const iosToggle = screen.getByRole("button", { name: "iOS" })
    fireEvent.click(iosToggle)
    expect(iosToggle.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe(
      "Showing iOS, Search"
    )

    const departuresToggle = screen.getByRole("button", { name: "Departures" })
    fireEvent.click(departuresToggle)
    expect(departuresToggle.getAttribute("aria-pressed")).toBe("true")
    expect(iosToggle.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByAltText("Android departures screen")).toBeTruthy()
    expect(screen.getByAltText("iOS departures screen")).toBeTruthy()
    expect(screen.getByText("Departures caption.")).toBeTruthy()
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe(
      "Showing Departures"
    )

    // Re-pressing the active screen keeps it selected.
    fireEvent.click(departuresToggle)
    expect(departuresToggle.getAttribute("aria-pressed")).toBe("true")
  })
})
