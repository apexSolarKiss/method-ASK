# method-ASK

![method-ASK banner](method-ASK-banner.jpg)

Methodology layer for the ASK family of projects.

This repo carries the cross-project method for designing systems that build systems: doctrine, topology, lineage, source-of-truth structure, and worked-example explanations at method altitude.

[`apexSolarKiss/control-surface`](https://github.com/apexSolarKiss/control-surface) owns the shared execution protocol, templates, prompts, project-instantiation workflow, and worked-example workflow notes. For local execution, method-ASK resolves the shared rules in [`AGENTS.md`](AGENTS.md) and installs the [handoff and transcript procedure](protocol/procedures/handoffs-and-transcripts.md) from the same owner pin.

## Layer relationship

- **`method-ASK`** (this repo) — methodology layer, upstream
- **[`control-surface`](https://github.com/apexSolarKiss/control-surface)** — execution-protocol layer
- **project repos** — downstream applications ([`asset-pipeline-ASK`](https://github.com/apexSolarKiss/asset-pipeline-ASK), [`urban-observatory`](https://github.com/apexSolarKiss/urban-observatory), [`mazes-ASK`](https://github.com/apexSolarKiss/mazes-ASK))

The methodology layer articulates the cross-project method; the execution-protocol layer encodes calibrated rules that operationalize the method per session; project repos apply the method and execution-protocol lineage to concrete domains.

Linked ASK repos are citations to worked examples, lineage surfaces, or layer relationships unless explicitly stated otherwise. They do not imply code dependency, schema import, aesthetic inheritance, or project-specific doctrine import.

## Status

`docs/method.md` carries the primary method articulation. Standalone doctrine docs and method-altitude worked-example explanations have landed in `docs/` and `examples/`; the article-line index lives at `docs/articles.md`. Illustrative diagrams have landed in [`docs/diagrams/`](docs/diagrams/) — a topology / relative-externality map, and bespoke figures for system-ASK (worked example), bounded generativity (doctrine), and the seed-mediated generated interface (doctrine + ontology); the diagrams are illustrative, and repo prose remains source of truth. Lineage remains a candidate for later PRs as substrate earns it.

## Repo contents

- `AGENTS.md` — repo-local workflow rules
- `docs/method.md` — primary method articulation
- `docs/` — standalone method doctrine and the article-line index
- `docs/intent-artifacts.md` — the intent-artifact ontology: carrier classes, activation postures, relay vs feeding, provenance projection
- `docs/diagrams/` — illustrative diagrams (topology; bounded generativity; seed-mediated generated interface + ontology; intent-artifact ontology; activation + lifecycle comparison; relay / feeding / ingestion; adversarial relay graph + PTX projection); not source of truth
- `examples/` — worked-example explanations at method altitude
- `tools/read/` — the site build: it renders the site's home page, and reading pages for `docs/`, `examples/` and the diagram sources from their Markdown and source files, when the site is built; the generated pages are build output and are not committed

## Anchor reading

- [*Method // Designing Systems That Build Systems*](https://atomicspacekitten.substack.com/p/method-designing-systems-that-build) — external articulation of the method category
- [*From Execution Proof Back to Normative Structure*](https://atomicspacekitten.substack.com/p/from-execution-proof-back-to-normative) — adversarial iteration as the methodology layer's primary motion
- [*Adversarial Collaboration*](https://atomicspacekitten.substack.com/p/adversarial-collaboration) — the within-session multi-mind complement, primarily resident in the execution-protocol layer

## License

Copyright 2026 Andrew S Klug // ASK

Licensed under the Apache License 2.0 // see [`LICENSE`](LICENSE)
