---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/notes/index.astro", "src/pages/projects.astro", "src/components/projects/ProjectsList.astro"]
---

# agiiga homepage

Mode: Experience. Extend the existing notes site's visual language.

THESIS: A personal creator homepage that makes the creator, work, and writing immediately discoverable.
OWN-WORLD: Preserve the existing narrow reading frame, white/dark surfaces, Atkinson mono structural typography, and purple links. Use the actual creator avatar and app screenshots.
STORY: English introduction and contact; recent notes; featured BeforeShorts with an English product screenshot; PodBrief and Promptfolio; RSS and email.
FIRST VIEWPORT: Clear creator identity followed by writing before projects, no invented proof. At mobile width the avatar remains subordinate and the app screenshot stays visible beside the copy. The existing theme control is the meaningful interaction, and the app CTA leads to the complete migrated website.
FORM: Owner-approved personal creator homepage, direct code implementation, existing notes style. Narrow extension of the site's existing system. seed:384ea35096071c7a was exploratory; no catalog challengers were available and no new visual world was adopted.
SIGNATURE: Actual BeforeShorts time-wallet screenshot beside a concise account of its earning mechanism.

Confirmed owner answers: personal creator homepage, foreground BeforeShorts/other projects/notes; direct code implementation.

Projects are maintained as one Markdown file per entry in `src/content/projects/`. The homepage and `/projects/` share `getProjects()` and `ProjectsList.astro`, including publication filtering, ordering, descriptions, links, and responsive presentation.
