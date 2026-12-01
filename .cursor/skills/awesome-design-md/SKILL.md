---
name: awesome-design-md
description: Use curated DESIGN.md files from real brand sites to generate consistent UI. Use when asked to make UI look like a named brand, apply a DESIGN.md, pick a design system from a real website, or create a DESIGN.md.
---

# awesome-design-md

Local catalog of Stitch-format `DESIGN.md` files from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md).

## When to use

- "Make this look like Linear / Stripe / Vercel / Apple / ..."
- "Use a DESIGN.md" / "give me design tokens from a real site"
- "Create a DESIGN.md for this product"

Do not treat any catalog brand as this project's identity unless the user names that brand.

## Workflows

### 1. Build UI like a brand

1. Map the request to a folder under `design-md/<slug>/`.
2. Read `design-md/<slug>/DESIGN.md` before generating UI.
3. Apply tokens, type, spacing, components, and do/don't rules from that file.
4. Do not invent colors, fonts, or radii that are not in the DESIGN.md.

If the slug is missing, fetch:

`https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<slug>/DESIGN.md`

### 2. Create a DESIGN.md

If the user wants a project DESIGN.md, draft one in the Stitch 9-section shape (overview, color, type, spacing, components, motion, do/don't, agent prompt). Infer from their brief and product UI, not from a random catalog brand.

### 3. No brand named

Do not pick a celebrity brand by default. Combine this skill with `design-taste-frontend` (direction) and only load a catalog file when the user asks for that look.

## Catalog location

Brand files live next to this skill:

`.cursor/skills/awesome-design-md/design-md/<slug>/DESIGN.md`
