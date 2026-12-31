import { useState } from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type {
  Figure as FigureValue,
  GalleryScreen,
  LabeledScreenshot,
  PlatformScreenshot,
  PlatformScreenshotPair,
} from "@/content/types"
import { useMessages } from "@/i18n/use-messages"

type Platform = keyof PlatformScreenshotPair

const platforms: ReadonlyArray<Platform> = ["android", "ios"]
const mono = "font-mono text-[0.75rem] tracking-[0.02em] text-muted-foreground"

/**
 * Case-study figure: single 16:10 image (or dashed placeholder), a static
 * side-by-side Android/iOS comparison, a labeled strip of phone screenshots,
 * or an interactive screen gallery.
 */
export function Figure({
  figure,
  eager = false,
}: {
  figure: FigureValue
  /** Above the fold (the hero): load it right away. */
  eager?: boolean
}) {
  if (figure.kind === "comparison") {
    return (
      <ComparisonFigure
        images={figure.images}
        caption={figure.caption}
        eager={eager}
      />
    )
  }

  if (figure.kind === "phones") {
    return (
      <PhoneStripFigure
        screens={figure.screens}
        caption={figure.caption}
        eager={eager}
      />
    )
  }

  if (figure.kind === "gallery") {
    return <GalleryFigure screens={figure.screens} eager={eager} />
  }

  const { image, alt, caption } = figure

  return (
    <figure className="mb-10">
      {image ? (
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="aspect-[16/10] h-auto w-full rounded-lg border object-cover"
        />
      ) : (
        <div className="grid aspect-[16/10] place-items-center rounded-lg border border-dashed bg-[repeating-linear-gradient(45deg,transparent_0_10px,color-mix(in_oklab,var(--muted-foreground)_5%,transparent)_10px_11px)] font-mono text-[0.75rem] tracking-[0.02em] text-muted-foreground">
          {alt}
        </div>
      )}
      <figcaption className="mt-2.5 text-[0.8125rem] text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

function ComparisonFigure({
  images,
  caption,
  eager,
}: {
  images: PlatformScreenshotPair
  caption: string
  eager: boolean
}) {
  const t = useMessages()

  return (
    <PhoneStripFigure
      screens={platforms.map((platform) => ({
        ...images[platform],
        label: t.caseStudy.figure.platforms[platform],
      }))}
      caption={caption}
      eager={eager}
    />
  )
}

function PhoneStripFigure({
  screens,
  caption,
  eager,
}: {
  screens: ReadonlyArray<LabeledScreenshot>
  caption: string
  eager: boolean
}) {
  const t = useMessages()

  return (
    <figure className={eager ? "mb-10" : "my-8 last:mb-0"}>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border bg-muted/40">
        <div className="absolute inset-0 flex items-center justify-center gap-4 p-3 sm:gap-8 sm:p-5">
          {screens.map((shot) => (
            <div
              key={`${shot.label}-${shot.src}`}
              className="flex h-full min-h-0 min-w-0 flex-col items-center justify-center gap-1.5 sm:gap-2"
            >
              <a
                href={shot.src}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-0 flex-1 items-center justify-center rounded-[12px] hover:opacity-95 motion-safe:transition-opacity sm:rounded-[18px]"
              >
                <img
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  loading={eager ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-auto max-w-full rounded-[12px] border object-contain sm:rounded-[18px]"
                />
                <span className="sr-only">
                  {" "}
                  ({t.caseStudy.figure.openFullSize})
                </span>
              </a>
              <span aria-hidden="true" className={mono}>
                {shot.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-2.5 text-[0.8125rem] text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

function GalleryFigure({
  screens,
  eager,
}: {
  screens: readonly [GalleryScreen, ...ReadonlyArray<GalleryScreen>]
  eager: boolean
}) {
  const t = useMessages()
  const [screenId, setScreenId] = useState(screens[0].id)
  const [platform, setPlatform] = useState<Platform>("android")
  const [announcement, setAnnouncement] = useState("")

  const activeScreen =
    screens.find((screen) => screen.id === screenId) ?? screens[0]

  return (
    <figure className="my-8">
      <div className="mb-4 flex flex-col items-start gap-2.5 min-[34rem]:flex-row min-[34rem]:items-center min-[34rem]:justify-between">
        <ToggleGroup
          aria-label={t.caseStudy.figure.screenPickerLabel}
          spacing={1}
          value={[activeScreen.id]}
          onValueChange={(value: Array<string>) => {
            const nextId = value[0]
            if (!nextId) return
            const nextScreen = screens.find((screen) => screen.id === nextId)
            if (!nextScreen) return
            setScreenId(nextId)
            setAnnouncement(t.caseStudy.figure.showingScreen(nextScreen.label))
          }}
        >
          {screens.map((screen) => (
            <ToggleGroupItem
              key={screen.id}
              value={screen.id}
              className="max-[34rem]:px-2.5"
            >
              {screen.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <ToggleGroup
          aria-label={t.caseStudy.figure.platformPickerLabel}
          spacing={1}
          className="min-[34rem]:hidden"
          value={[platform]}
          onValueChange={(value: Array<string>) => {
            const next = value[0] as Platform | undefined
            if (!next) return
            setPlatform(next)
            setAnnouncement(
              t.caseStudy.figure.showingPlatformScreen(
                t.caseStudy.figure.platforms[next],
                activeScreen.label
              )
            )
          }}
        >
          {platforms.map((item) => (
            <ToggleGroupItem key={item} value={item}>
              {t.caseStudy.figure.platforms[item]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <div className="rounded-lg border bg-muted/40 px-4 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto grid max-w-[31.5rem] grid-cols-2 gap-6 max-[34rem]:max-w-[16rem] max-[34rem]:grid-cols-1">
          {platforms.map((item) => (
            <GalleryShot
              key={item}
              shot={activeScreen.images[item]}
              label={t.caseStudy.figure.platforms[item]}
              openFullSize={t.caseStudy.figure.openFullSize}
              eager={eager}
              visibleOnMobile={platform === item}
            />
          ))}
        </div>
      </div>

      <figcaption className="mt-2.5 min-h-[2.75rem] text-[0.8125rem] text-muted-foreground">
        {activeScreen.caption}
      </figcaption>
    </figure>
  )
}

function GalleryShot({
  shot,
  label,
  openFullSize,
  eager,
  visibleOnMobile,
}: {
  shot: PlatformScreenshot
  label: string
  openFullSize: string
  eager: boolean
  visibleOnMobile: boolean
}) {
  return (
    <div
      className={
        visibleOnMobile
          ? "flex min-w-0 flex-col items-center gap-2"
          : "hidden min-w-0 flex-col items-center gap-2 min-[34rem]:flex"
      }
    >
      {/* Reserve the taller Android aspect ratio so switching screens or
          platforms on mobile never shifts the layout. */}
      <div className="relative aspect-[960/2142] w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <a
            href={shot.src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex max-h-full max-w-full items-center justify-center rounded-[20px] hover:opacity-95 motion-safe:transition-opacity"
          >
            <img
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={shot.alt}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className="h-auto max-h-full w-auto max-w-full rounded-[20px] border object-contain"
            />
            <span className="sr-only"> ({openFullSize})</span>
          </a>
        </div>
      </div>
      <span aria-hidden="true" className={`${mono} max-[34rem]:hidden`}>
        {label}
      </span>
    </div>
  )
}
