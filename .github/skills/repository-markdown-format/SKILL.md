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



<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Reference title](https://example.com)

</details>

```

Place the `List of References` block immediately after the `Last updated` and separator section, before the main page content.

## Required references format

Use an exact collapsible block name:

```md
<details>
<summary><b>List of References</b> (Click to expand)</summary>

- [Reference title](https://example.com)

</details>
```

Do not place reference bullets at the end of the page or use a separate `## References` heading.

## Required badge block

Do not add a `Badge`, `Badges`, or `#attachment:Pasted Image` heading. Place the badge HTML directly at the end of the page as the final content.
Do not create a standalone `Pasted Image`, `Attachment`, or `#attachment` section. Integrate images directly in the relevant explanation with alt text and an optional source/caption line.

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
- Where a page can benefit from an explanation, add a purpose-built diagram or image in the relevant section instead of relying only on prose or screenshots.
- Do not add a dedicated `Visual references`, `Images`, `Badges`, or `Pasted Image` heading. Integrate the image beside the content it explains.
- Use a repository-local image or SVG when the visual is custom. Add a short alt text and optional source line.
- Verify relative image paths in both the repository copy and `docs/source/` copy.
- Do not store secrets, real keys, tenant names, or customer data.
- Keep review and licensing information clearly labeled as guidance rather than a legal determination.
