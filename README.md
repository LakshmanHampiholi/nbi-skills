# Not Boring Icons skills

Three skills that let any chat find, draw and animate icons in the Not Boring Icons style, including icons the library doesn't have yet. Everything they need is inside: the geometry engine with all ~1,100 icon definitions, the build (Stroke / Solid / Duotone / Twotone), the 400+ reviewed animation recipes, the checks, and Laksh's rules from every review.

| Skill | What it does |
|---|---|
| `nbi-icons` | Start here. Search the library, export SVG / React / Vue, render sheets, route the request. |
| `nbi-icon-maker` | Draw a new icon as code with the squircle engine; build all four styles; checks for geometry, the v2 rules, 16 px at 1x and "reads as something else". |
| `nbi-icon-motion` | Hover animation recipes: write, lint, audit (loose ends, collisions, clipping), filmstrip, preview, export. Works on library icons and on new ones from the maker. |

Requirements: Node 18 or later. Chrome or Chromium for the PNG sheets, filmstrips and the motion audit (found automatically, or set `CHROME=/path/to/chrome`). No `npm install`.

## Install

**Claude Code** (work laptop or anywhere): clone the repo and copy the three folders into your skills folder: `~/.claude/skills/` for every project, or `<project>/.claude/skills/` for one.

```bash
git clone https://github.com/LakshmanHampiholi/nbi-skills.git
cp -R nbi-skills/nbi-icons nbi-skills/nbi-icon-maker nbi-skills/nbi-icon-motion ~/.claude/skills/
```

Start a new chat and ask, for example, "make an animated passport icon". To update later: `cd nbi-skills && git pull`, then copy again.

**Claude.ai / Claude desktop chat:** download `nbi-icons.zip`, `nbi-icon-maker.zip` and `nbi-icon-motion.zip` from the repo's [latest release](https://github.com/LakshmanHampiholi/nbi-skills/releases/latest). Then Settings → Capabilities → Skills → Upload skill, once per zip. Code execution must be on.

**Other agents (Codex, Cursor):** put the three folders in the project and point the agent at each `SKILL.md`.

## Rebuild after changes

From the Not Boring Icons project: `sh share/publish-skills.sh "what changed"`. It rebuilds from the current engine, icons, recipes and rules (`share/build-skills.cjs`), pushes this repo and replaces the release zips. Edit the hand-written parts in `share/skills-src/`.

