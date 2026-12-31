import home from "@/assets/projects/financial-scoring-home.webp"
import type { ProjectContent } from "../../types"

export const financialScoring = {
  blurb:
    "An internal financial scoring and rating application at Česká spořitelna. I joined the team as a frontend developer and moved into fullstack development.",
  summary:
    "An internal application for assessing clients in selected segments, bringing together financial data imports, scoring, rating, and background processing.",
  facts: {
    role: "Frontend developer, later fullstack developer at Česká spořitelna",
    timeline: "2023 - 2026",
  },
  hero: {
    image: { src: home, width: 1600, height: 1000 },
    alt: "Illustrative Czech-language client workspace showing a client header, Scoring 1, Scoring 2, and Rating tabs, an editable balance sheet and income statement table, import, export, and save controls, and a calculation in progress",
    caption:
      "Illustrative mockup with fictional financial data. The original application is internal to Česká spořitelna, and its interface and scoring rules are confidential.",
  },
  problem: [
    {
      type: "paragraph",
      text: [
        "The team needed to support financial scoring and rating for selected client segments. That involved working with large editable financial tables, importing and exporting data, and running services asynchronously.",
      ],
    },
  ],
  built: [
    {
      type: "paragraph",
      text: [
        "I started on the frontend, working with React, Vite, Material UI, and TanStack. Over time, my role expanded into fullstack development.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "The backend consisted of FastAPI microservices backed by Cosmos DB. We ran the application on Azure Kubernetes Service, with Terraform and Argo CD for infrastructure and deployment.",
      ],
    },
    {
      type: "decision",
      paragraphs: [
        [
          "I architected and optimized the ",
          { strong: "table rendering for thousands of editable rows" },
          ", alongside ",
          { strong: "import payload optimization and data-entry UX" },
          ". Because users edit financial statement figures directly in dense tables, a straightforward grid of controlled inputs quickly runs into sluggish typing, heavy re-renders, and slow imports.",
        ],
        [
          "Treating rendering performance, payload size, and editing ergonomics as core architecture rather than a later patch meant more upfront structure than a simple table implementation would require. What it bought was a workspace that stays responsive across large statements and heavy editing workflows.",
        ],
      ],
    },
  ],
} as const satisfies ProjectContent
