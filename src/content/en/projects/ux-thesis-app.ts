import results from "@/assets/projects/ux-thesis-app-results.webp"
import type { ProjectContent } from "../../types"

export const uxThesisApp = {
  blurb:
    "A local reviewer that inspects web forms and checkout flows with multimodal AI models, then measures what they catch and miss against three UX practitioners.",
  summary:
    "A tool for testing whether multimodal models can inspect real web forms the way UX practitioners do — on the same frozen screens, without submitting live checkouts, and with findings pinned to specific elements.",
  facts: {
    role: "Master’s thesis prototype at VŠE Prague — product, backend, frontend, and evaluation",
    timeline: "Late 2025 - 2026",
  },
  hero: {
    image: { src: results, width: 1600, height: 1000 },
    alt: "UX Reviewer results screen showing a numbered screenshot of a Czech barbershop booking form on the left with numbered finding pins, and a finding card on the right titled with its heuristic, with severity, type, and confidence badges, observed evidence, expected impact, recommendation, CSS selector, verification note, and human verdict controls",
    caption:
      "Example run on a Czech booking form used during prompt tuning (not an evaluated site). Findings are AI-generated proposals for a developer to check and judge.",
  },
  problem: [
    {
      type: "paragraph",
      text: [
        "A frontend developer working without a dedicated UX designer can paste a screenshot into a multimodal model and get a list of usability critiques in seconds. The open question is how many real problems that list leaves out, how often the critiques hold up against the actual DOM, and whether a multi-call pipeline is worth the extra latency and cost.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "Evaluating that honestly on real Czech e-commerce, transit, library, and insurance forms runs into a second constraint: live sites change between runs, A/B tests shift the layout, and clicking through a checkout risks submitting a real form. Models and human practitioners had to inspect the same frozen screens.",
      ],
    },
  ],
  built: [
    {
      type: "list",
      items: [
        [
          "One shared Python backend (",
          { code: "uxreview" },
          ") serving both a local React + TypeScript review UI and a Lab/Scoring CLI, so interactive reviews and the 336-run evaluation grid execute the exact same pipeline code, backed by 165 offline tests.",
        ],
        [
          "A Playwright capture pipeline that saves a 1,366×900 full-page screenshot, a simplified ",
          { code: "dom.json" },
          " of visible form controls and ARIA attributes, a Pillow numbered overlay (set-of-marks), and a versioned task-context record. Declarative YAML step files reach cart or validation states while blocking non-GET requests: known analytics calls get an empty 204 instead of going out, and only preparatory steps — such as adding an item to a cart — can opt in to a same-origin request.",
        ],
        [
          "Thin adapters directly over the official OpenAI, Anthropic, and Google SDKs (testing ",
          { code: "gpt-6-luna" },
          ", ",
          { code: "claude-haiku-5-5" },
          ", and ",
          { code: "gemini-4-hydrogen" },
          "), rejecting orchestration frameworks like LangChain or LlamaIndex so request parameters, raw responses, parse failures, token counts, and costs are all recorded in SQLite, with a SHA-256 ",
          { code: "configKey" },
          " that makes grids resumable — at the cost of maintaining three provider wrappers myself.",
        ],
        [
          "Two strategies compared head-to-head: a single-call zero-shot pass over Nielsen’s ten heuristics and a structured pipeline that splits 35 form checks across five detection calls, runs a conditional sixth skeptical verification pass, and assigns severity with deterministic rules. Both pass the same hard schema and DOM checks.",
        ],
        [
          "A split-screen web interface that pins findings onto the screenshot, filters them by heuristic, severity, or type, lets a developer record verdicts with notes, and exports the reviewed run as JSON.",
        ],
      ],
    },
    {
      type: "decision",
      paragraphs: [
        [
          "I froze every screen into a ",
          { strong: "local snapshot behind a submission guard" },
          " and enforced ",
          { strong: "separate output schemas per input condition" },
          ". Screenshot-only runs can only return normalized bounding boxes and never see element IDs; marked DOM + context runs must return a valid ",
          { code: "elementId" },
          ", and the backend resolves the CSS selector and region from ",
          { code: "dom.json" },
          ".",
        ],
        [
          "I rejected letting models drive a live browser agent. Live navigation would have surfaced multi-step interaction bugs, but sites drift between runs and submitting a checkout form carries real side effects. Freezing single states meant every model, strategy, and human rater judged the same captured screen state — at the explicit cost of putting 23 of the 82 reference problems (those requiring live interaction) out of reach.",
        ],
      ],
    },
    {
      type: "paragraph",
      text: [
        "To keep tuning from leaking into results, three tuning screens from two other sites stayed strictly isolated from the 14 evaluation screens, enforced in code until the prompt, checklist, and rule hashes were frozen via preflight.",
      ],
    },
  ],
  outcome: [
    {
      type: "stats",
      items: [
        {
          label: "Single-run recall",
          value: "12–20%",
          note: "of 59 detectable problems with DOM + context",
        },
        {
          label: "Extra valid findings",
          value: "95–99",
          note: "per rater, 204-item blind sample",
        },
        {
          label: "Rule severity match",
          value: "31–39%",
          note: "exact agreement with human raters",
        },
      ],
    },
    {
      type: "paragraph",
      text: [
        "The first number is the point. Across 336 completed runs (zero structured-output parse errors) on 14 frozen screens from four Czech websites — ",
        { code: "rohlik.cz" },
        ", ",
        { code: "cd.cz" },
        ", ",
        { code: "mlp.cz" },
        ", and ",
        { code: "koop.cz" },
        " — evaluated against an independent reference set of 82 problems from three UX practitioners, a single review with marked screenshots, DOM, and task context still missed four out of five problems it could reasonably have caught. Even combining all 336 runs matched only 52% of the 82 reference problems at least once, and combining three structured runs reached at most 25% of the 59 detectable problems.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "The second number keeps that from reading as useless noise. In a blind sample of 204 unmatched findings, each practitioner independently judged 95 to 99 items to be valid issues beyond the original reference set (though they often disagreed on which ones), and none of the 40 sampled recommendations on matched findings were rated irrelevant (79–93% rated directly actionable for Haiku). Direct API costs stayed between $0.0009 and $0.12 per screen ($11.65 across the entire thesis), with Haiku and Luna offering far better cost per reference problem found than Gemini, which ran at low reasoning effort.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "The structured pipeline cut empty runs sharply (from 50% to 5% on Luna and 32% to 5% on Gemini) and surfaced 2.6 to 12.5 times more findings per run at 5.2 to 6.8 times the cost, but it did not prove higher precision than the single-call prompt. And the third number broke one of my own design assumptions: deterministic severity rules agreed poorly with practitioners (Cohen’s κ from −0.14 to 0.08, compared with 0.58–0.70 between the practitioners themselves). As a product, the tool works as a cheap second opinion for a developer to verify — never a replacement for human review.",
      ],
    },
  ],
  retrospective: [
    {
      type: "paragraph",
      text: [
        "I’d treat the simplified DOM as a tested contract before freezing screens. ",
        { code: "dom.json" },
        " omitted the ",
        { code: "checked" },
        " state on checkboxes and radios, forcing models to read checkbox state visually from screenshots — a capture gap that showed up during tuning and could not be fixed without recapturing screens already handed to human raters. More broadly, misread screenshots or confused elements accounted for 41% of the reasons raters gave for rejecting a finding.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "I’d leave severity to the human reviewer instead of shipping deterministic rules. Consistent scores looked neat on paper, but a 31–39% exact match against practitioners could give developers false confidence in priority.",
      ],
    },
    {
      type: "paragraph",
      text: [
        "I’d also run smaller ablations and capture short multi-step state sequences before locking the grid. Testing DOM without task context and the checklist without the verification call would have isolated what actually drove the differences, and paired pre/post-interaction snapshots would have brought validation and state-transition bugs into scope without giving up reproducibility.",
      ],
    },
  ],
} as const satisfies ProjectContent
