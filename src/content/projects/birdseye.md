---
title: "Birdseye"
tileTitle: "Mission Control for Omarchy"
role: "Creator"
org: "Open source"
domain: "Linux desktop"
summary: "An Omarchy plugin that lays out every open window, on every workspace, as a grid of live thumbnails — click one and Hyprland takes you there."
tile: image
image: ../../assets/img/birdseye-preview.webp
span: md
featured: false
order: 6
links:
  - label: "GitHub: erasmus/omarchy-birdseye"
    url: "https://github.com/erasmus/omarchy-birdseye"
  - label: "Omarchy plugin directory: Birdseye"
    url: "https://plugins.omarchy.org/plugin.html?id=erasmus.birdseye"
---

<div class="tldr">
  <p class="label">TL;DR</p>
  <p>Birdseye is a simple macOS Mission Control-style overview for Omarchy.
  Open it and every window you have — on every workspace — is laid out as a
  grid of live thumbnails on a dimmed backdrop. Click one, or arrow to it and
  press Enter, and Hyprland takes you there.</p>
</div>

<figure class="bleed-wide">

![Birdseye showing every open window as a grid of live thumbnails](../../assets/img/birdseye-preview.webp)

</figure>

## Concept: see everything at once

Omarchy is a tiling Linux desktop built around workspaces, which is great
until you lose track of where a window went. Birdseye borrows the answer from
macOS: one key, and everything that is open is in front of you.

## What it does

- **Every window, one screen.** Windows from all regular workspaces, sorted by
  workspace and then position.
- **Live thumbnails.** Each cell is a real-time capture of the window, not a
  stale snapshot, so you can watch a build finish or a page load from the grid.
- **Shape-preserving layout.** Thumbnails keep their window's aspect ratio and
  share one height per row; the layout picks the row count that makes them
  largest for your screen.
- **Keyboard or mouse.** Hover to select and click to jump, or use the arrow
  keys, Tab, and Enter. A three-finger swipe up opens it on a touchpad.
- **Follows your theme.** Colours, font, and corner radius come from the
  Omarchy shell, so it matches whichever theme is active.

## Small and private by design

The whole plugin is three files of QML and JavaScript running inside the
Omarchy shell. It talks to Hyprland to list and focus windows, and captures
them only while the overview is open. It makes no network requests, spawns no
processes, and writes nothing to disk.

## Install

```bash
omarchy plugin add https://github.com/erasmus/omarchy-birdseye.git --enable
```

Then bind it to a key — the
[README](https://github.com/erasmus/omarchy-birdseye#install) has the
one-line Hyprland config.
