---
name: repository-markdown-format
description: Apply the repository Markdown and documentation formatting standard for demos, READMEs, headings, generated images, links, and badges.
---

# Repository Markdown format

Use this format for Markdown demo pages and README updates in this repository.

## Required page header

Immediately after the main H1 title, use:

```md
Atlanta, USA

[GitHub](https://github.com/) [Cloud2BR OSS - Learning Hub](https://github.com/Cloud2BR-MSFTLearningHub)

Last updated: 2026-01-29

----------
```

For new pages, set `Last updated` to `2026-01-29` unless the repository owner explicitly requests another date.

## Required content pattern

- Start with a concise purpose statement.
- Use descriptive H2 and H3 headings.
- Add diagrams or screenshots when they explain a workflow.
- Store page images in a local `images/` folder next to the demo.
- Mirror user-facing source content in `docs/source/`.
- Include official Microsoft references at the end.
- Mark important caveats in a blockquote or admonition.
- Use `<!-- START BADGE -->` and `<!-- END BADGE -->` exactly at the end of the page.

## Required badge block

```md
<!-- START BADGE -->
<div align="center">
  <img src="https://img.shields.io/badge/Total%20views-1465-limegreen" alt="Total views">
  <p>Refresh Date: 2026-04-07</p>
</div>
<!-- END BADGE -->
```

## Link and image rules

- Prefer official Microsoft Learn, Microsoft product, or Microsoft 365 Developer documentation.
- Verify relative image paths in both the repository copy and `docs/source/` copy.
- Do not store secrets, real keys, tenant names, or customer data.
- Keep review and licensing information clearly labeled as guidance rather than a legal determination.
