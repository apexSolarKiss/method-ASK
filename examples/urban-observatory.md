# urban-observatory

## Role in the method

The early work on [`apexSolarKiss/urban-observatory`](https://github.com/apexSolarKiss/urban-observatory) raised questions that [**pipeline**](https://github.com/apexSolarKiss/pipeline) had left open. How does a project recover and validate intent before a repo exists? What belongs in the grounding note once the repo takes shape? Which claims in a handoff can guide current work?

The role is structural, not biographical. The project is the worked example; the method is the durable element.

## What this project surfaced

The following method elements emerged through urban-observatory work:

- **Source-of-intent recovery as architecture** — the load-bearing sequence *recovered intent → validated constraint → repo*. Project inception from messy AI-mediated exploration requires reconciliation of overlapping conversation captures before any synthesis can begin.
- **Validation loop discipline** — the structural pattern that keeps the model from authoring the source of intent it is supposed to serve. AI does not produce another polished frame; the operator validates against durable purpose.
- **Bootstrap / post-bootstrap grounding-note freshness** — pre-repo grounding notes carry repo-shape thinking, planned file inventory, "future repo" framing. Once the repo exists and owns project truth, that material becomes fast-aging.
- **Architecture-uncertain instantiation pressure** — validated that the architecture-uncertain overlay generalizes beyond [**pipeline**](https://github.com/apexSolarKiss/pipeline) to a second pressure surface.
- **Cross-surface critique as method instrument** — the protocol repo was reviewed not only against its own grounding note but in the context of its downstream repos and their grounding notes. That broader synthesis caught a failure mode that downstream-local critique could not.
- **Domain-authority handoffs** // ASK is the project's architect/operator. Teresa (TMK) holds domain authority and sets the strategic vision. The project's grounding note v12 added a guardrail for incoming handoffs. Before a claim guides current repo work, classify it against the current project stage as valid source-of-intent, current-stage refinement, future roadmap, advisor scratch or premature implementation architecture.

## What the protocol repo absorbed

[`control-surface`](https://github.com/apexSolarKiss/control-surface) absorbed the patterns that generalize beyond the urban-observatory domain:

- Post-Bootstrap Trim Pass in [`templates/grounding-note.template.md`](https://github.com/apexSolarKiss/control-surface/blob/main/templates/grounding-note.template.md#post-bootstrap-trim-pass) — the lifecycle gate that forces a pre-repo grounding note to shed fast-aging setup material once the repo begins owning project truth
- Pointers from the project-instantiation prompt, advisor template, and workflow doc to the new gate
- Architecture-uncertain rules overlay generalizability validated (the overlay was already in `control-surface`; urban-observatory pressure confirmed it earns its place beyond [**pipeline**](https://github.com/apexSolarKiss/pipeline))
- [`control-surface/examples/urban-observatory/notes.md`](https://github.com/apexSolarKiss/control-surface/blob/main/examples/urban-observatory/notes.md) workflow-asset summary

`control-surface` declined to absorb the project's handoff guardrail. It stayed in the `urban-observatory` grounding note. `method-ASK` initially recorded the broader pattern as an observation.

## What method-ASK preserves

[`docs/method.md`](../docs/method.md) links to *From Conversation to Control Surface*, an account of how the project began. [`docs/source-of-intent.md`](../docs/source-of-intent.md) describes how to recover and validate intent. Its [handoff rule](../docs/source-of-intent.md#external--domain-authority-handoff-classification) applies wherever domain authority and the architect/operator role are separate. Classify each claim independently. A domain judgment can bind within its delegated scope while an implementation proposal in the same memo remains premature. The proposal stays on hold until the architect/operator promotes it. Review alone does not advance the project stage.

## Boundary notes

Domain-specific content lives in [`apexSolarKiss/urban-observatory`](https://github.com/apexSolarKiss/urban-observatory), not here:

- urban-policy, planning, and public-data domain details
- the project's source packs, conversation captures, and intent-recovery records
- the project-specific domain-authority handoff classification guardrail itself (lives in `urban-observatory`'s grounding note v12)
- protected payloads (project-specific source-of-intent loops, project positioning, planning-domain vocabulary)

[Method-ASK](../README.md) promoted the rule under the [structural-argument exception](../docs/absorption-discipline.md#evidence-thresholds). The split in authority creates the same need to classify claims across projects. The only open question is whether the rule will outgrow the categories in `docs/source-of-intent.md` and need its own document, `docs/external-handoff-classification.md`.
