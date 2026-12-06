# Managing projects

Projects use an Astro content collection, like notes. Each Markdown file in
`src/content/projects/` defines one project. Both `/` and `/projects/` read the
published collection through `getProjects()` and render `ProjectsList.astro`.

To add a project, create a file such as `src/content/projects/example.md`:

```yaml
---
title: Example
href: https://example.com/
description: A short description of the project.
category: Web app
order: 40
draft: false
---
```

Lower `order` values appear first; matching values are sorted by filename.
`draft: true` hides a project from both pages. Editing a title, description,
link, category, or order updates both lists at the next build.

The optional `featured` fields enable the existing image showcase. See
`beforeshorts.md` for an example. Image paths are relative to the Markdown file.
Store project images in `src/content/projects/images/`, grouped by project when
helpful. For example, `beforeshorts.md` uses
`./images/beforeshorts/icon.png` and `./images/beforeshorts/en-US-01-wallet.jpg`.
Astro validates them and generates responsive WebP variants during the build.
The BeforeShorts product page reads all seven app images from the same directory;
there are no duplicate project images under `public/`. In its HTML template,
`data-project-image="filename"` is replaced with responsive image URLs at build
time. An unknown filename fails the build instead of publishing a broken image.
Project links may be local paths or HTTP(S) URLs. Project files define list
entries; their links point to the existing app pages or external websites.
