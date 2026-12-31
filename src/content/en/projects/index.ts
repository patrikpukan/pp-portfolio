import type { ProjectSlug } from "../../projects"
import type { ProjectContent } from "../../types"
import { aukcieholubov } from "./aukcieholubov"
import { financialScoring } from "./financial-scoring"
import { ledgerly } from "./ledgerly"
import { metroprague } from "./metroprague"
import { northwindOps } from "./northwind-ops"
import { prettifymusic } from "./prettifymusic"
import { trailhead } from "./trailhead"
import { useFormState } from "./use-form-state"

// Every project needs prose in every locale; a missing one is a type error.
export const projects = {
  aukcieholubov,
  metroprague,
  prettifymusic,
  "financial-scoring": financialScoring,
  ledgerly,
  "northwind-ops": northwindOps,
  trailhead,
  "use-form-state": useFormState,
} as const satisfies Record<ProjectSlug, ProjectContent>
