---
title: "Cavling-bench"
tileTitle: "Benchmarking LLMs on Danish journalism"
role: "Creator"
org: "Open source"
domain: "AI evaluation"
summary: "An open benchmark for Danish newsrooms: which language models can be trusted with editorial tasks, on what evidence, and at what cost of dependency."
tile: image
image: ../../assets/img/cavling-bench-tile.png
span: md
featured: false
order: 5
links:
  - label: "Website: erasmus.fyi/cavling-bench"
    url: "https://erasmus.fyi/cavling-bench"
  - label: "GitHub: erasmus/cavling-bench"
    url: "https://github.com/erasmus/cavling-bench"
---

<div class="tldr">
  <p class="label">TL;DR</p>
  <p>Cavling-bench is an open benchmark that answers one question for Danish
  news publishers: which language models can be trusted with Danish editorial
  tasks, on what evidence, and at what cost of dependency? Six fixed tasks,
  40 public source texts, no single overall score. Results at
  <a href="https://erasmus.fyi/cavling-bench">erasmus.fyi/cavling-bench</a>.</p>
</div>

## Concept: evidence for a newsroom decision

Most model leaderboards are in English and measure general ability. A Danish
editor deciding whether a model can draft a wire story needs something
narrower: does it stay faithful to the source, does it write good Danish, does
it hit the house tone, and does it follow the format — and what does the
newsroom become dependent on by choosing it?

Cavling-bench measures exactly that, and reports the dependency side next to
the quality side: price, latency, open weights, licence, and EU data
residency for every model.

## Six editorial tasks

Each model is run on the same six tasks over 40 Danish public source texts —
press releases and publications from public authorities:

- **Telegram** — a wire-style news story
- **Rubrik** — headline and subheading
- **Faktaboks** — a fact box
- **Versionering** — rewriting for a different outlet's voice
- **Forkortelse** — shortening
- **Lydmanus** — a script for audio

Tone is judged against three invented style guides — a tabloid, a national
broadsheet, and a business paper — so no real publisher's voice is being
imitated.

## How output is scored

Output is scored on four dimensions: source fidelity, tone fit, Danish
language quality, and format compliance. Three layers do the scoring:

- **Mechanical checks** against hand-curated facts for each source text.
- **Two judge models from different model families**, so no model grades its
  own relatives.
- **A human spot check**, with agreement between humans and judges reported
  rather than assumed. Where agreement falls below the threshold, the scores
  are marked as indicative only.

There is deliberately no overall score. Every table ranks per task and per
dimension, and every number carries a 95% bootstrap confidence interval.

## First results

The first run, on 10 November 2026, scored four of the thirteen pinned models —
1,440 outputs in total. Two things stood out:

- **Fidelity is close.** On the versioning task, the share of supported claims
  ran from 92% to 99%, with overlapping intervals for most models.
- **Price is not.** The cost of 1,000 wire stories ranged from USD&nbsp;0.40
  for an open-weights model to USD&nbsp;40.02 for a proprietary frontier model.

## Open and reproducible

The whole pipeline — collect, generate, check, judge, report — is idempotent,
and the report can be rebuilt from the committed scores without any API keys.
Code is MIT-licensed; data, outputs, scores, and results are CC&nbsp;BY&nbsp;4.0.
