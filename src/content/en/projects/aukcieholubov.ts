import home from "@/assets/projects/aukcieholubov-home.webp"
import lot from "@/assets/projects/aukcieholubov-lot.webp"
import type { ProjectContent } from "../../types"

export const aukcieholubov = {
  blurb:
    "A live auction site for racing pigeons. I built the bidding engine to handle people bidding on the same bird in the last few seconds.",
  summary:
    "A racing-pigeon auction portal that has to get the price and the winner right, even when bids arrive at the same moment from phones on bad connections.",
  facts: {
    role: "Product decisions, architecture, development and operations; visual design with a designer",
    timeline: "October 2026 - now, live since 26 December 2026",
  },
  hero: {
    image: { src: home, width: 1600, height: 1000 },
    alt: "Aukcieholubov.sk homepage listing two running auctions, each with a countdown, the number of pigeons and the average price",
    caption: "Running auctions with demo data. The interface is in Slovak.",
  },
  problem: [
    {
      type: "paragraph",
      text: [
        "Each pigeon has its own price, leader, and deadline. A new competing bid in the last minute adds five minutes, so nobody wins just by clicking last.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "Bidders can also set a private limit and let the site bid for them. If two people bid at once, or someone retries after losing their connection, the price and the winner still have to be right.",
      ],
    },
  ],
  built: [
    {
      type: "list",
      items: [
        [
          "Before settling the architecture, I started with a clickable mock to test the flow, because changing a mock is cheaper than changing an app.",
        ],
        [
          "Many breeders are older, so I chose large text, high contrast, and big buttons over a denser layout.",
        ],
        [
          "One TypeScript monorepo with three services: TanStack Start for web and bidding, a worker for closing and email, and an isolated media service for photo processing.",
        ],
        [
          "The bidding rules are plain functions, tested against the scenarios in the written spec.",
        ],
        [
          "Before canceling a mistaken bid, the admin can see how it would change the price and leader.",
        ],
        [
          "Encrypted backups and a recovery mode that boots paused after a restore, so stale data cannot close lots or email winners.",
        ],
      ],
    },
    {
      type: "decision",
      paragraphs: [
        [
          "I handle each bid in ",
          { strong: "one PostgreSQL transaction" },
          ". It locks the pigeon’s row, then checks the database clock with ",
          { code: "clock_timestamp()" },
          ". A bid can arrive before the deadline and still be too late by the time it gets the lock.",
        ],
        [
          "Bids on the same pigeon have to wait their turn, while bids on other pigeons carry on. I chose that over optimistic locking because retries would pile up exactly when everyone is bidding at once.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: [
        "For live prices I chose polling over WebSockets. Phones lose connections, and polling recovers on the next request. The displayed price can lag by a few seconds, but every bid is checked against the database.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "Background jobs live in Postgres through pg-boss instead of Redis, so bids and follow-up events commit together, at the cost of extra database load. A rolled-back bid never triggers an email. The worker closes ended lots separately, while the bid transaction enforces the deadline itself.",
      ],
    },
    {
      type: "figure",
      figure: {
        image: { src: lot, width: 1600, height: 1000 },
        alt: "Page of a single pigeon with its ring number, image, current price, leading bidder and countdown",
        caption:
          "Single lot view with demo data. Bidders appear by number and country. Their maximum bids stay private.",
      },
    },
  ],
  outcome: [
    {
      type: "stats",
      items: [
        {
          label: "Lots that failed checks",
          value: "0",
          note: "of 80, 30 of them closed",
        },
        {
          label: "Bid response time",
          value: "15.5 ms",
          note: "95th percentile, local load test",
        },
        {
          label: "Average traffic",
          value: "265 req/s",
          note: "177,649 requests, none failed",
        },
      ],
    },
    {
      type: "paragraph",
      text: [
        "The first number matters most to me. After the run, I checked that prices, bid histories, and recorded winners agreed, and that no lot closed early. It all ran on one laptop, with simultaneous bids, a backup running, and database connections cut on purpose, so these are local test results, not production measurements.",
      ],
    },
  ],
  retrospective: [
    {
      type: "paragraph",
      text: [
        "I’d test sign-up with real email delivery earlier. A local mail fake shows that the app sent a message, not that it reaches someone’s inbox.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "I’d also run the load test on production-like hosting earlier, since a local run cannot measure proxy behavior, real network latency, or external storage and email.",
      ],
    },
  ],
} as const satisfies ProjectContent
