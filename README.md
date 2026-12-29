# Portfolio content authoring

Write the resume and case studies in the private `zgildo01/Zeus-Vault` Obsidian vault. This repository contains the site that validates and publishes those notes.

- [Write a new case study](#case-studies)
- [Edit the resume](#resume)
- [Preview locally](#local-preview)
- [Publish or unpublish](#publishing)
- [Understand content access](#how-the-site-accesses-content)
- [Troubleshoot a missing update](#troubleshooting)
- [Maintain dependencies](#dependency-maintenance)

## Content locations

The configured source branch is **`master` in Zeus-Vault**. The portfolio's production code branch is **`main` in astro-portfolio**.

```text
Zeus-Vault/
├── resume.md
└── portfolio/
    ├── templates/
    │   └── Case study.md
    └── work/
        ├── release-workflow-automation.md
        └── another-case-study.md
```

Create case studies directly inside `portfolio/work/`. Nested folders are not read. Keep templates and authoring instructions outside that folder. Do not add content files to the portfolio's `src/pages/` directory.

Only the resume and the configured work directory are read for publication; other journal notes are not included. Anything in the resume or a published case study is intended for the public website.

## Case studies

Copy the existing vault template at `portfolio/templates/Case study.md`, or copy the complete example below into a new note such as `portfolio/work/release-workflow-automation.md`.

Keep `status: draft` while writing. Replace the illustrative details with your own work before publishing.

```markdown
---
schemaVersion: 1
status: draft
slug: release-workflow-automation
title: Making release workflows easier to maintain
description: Shared release tooling reduced repeated setup and made delivery steps clearer.
organization: Example organization
category: Platform engineering
role: Workflow design and implementation
technologies:
  - Azure DevOps
  - Git
  - YAML
workflow:
  section: approach
  steps:
    - Review the existing release process
    - Build and validate a reusable pipeline step
    - Adopt the step in a release pipeline
---

## The problem

Teams maintained similar release steps separately. Small differences made the process harder to understand and update consistently.

## My contribution

I reviewed the existing workflows and implemented a reusable step for the repeated release task. I worked with the teams to check that it met their needs.

## The approach

I separated shared behavior from project-specific settings and tested the step in a representative pipeline before expanding its use.

The configuration kept each team's required inputs explicit while giving the shared behavior one place to maintain.

## The outcome

Teams could reuse the step instead of maintaining separate implementations. The release process became easier to explain and update.
```

### Case-study fields

The opening `---` block is YAML frontmatter. Every field below is required for publication except `workflow`.

| Field           | Format and purpose                                                                                                                                                            |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schemaVersion` | The number `1`. The capitalization differs from the resume's `schema_version`.                                                                                                |
| `status`        | `draft` or `published`. Use these lowercase spellings when authoring.                                                                                                         |
| `slug`          | A unique lowercase URL segment using letters, numbers and single hyphens, such as `release-workflow-automation`. No spaces, slashes, underscores or leading/trailing hyphens. |
| `title`         | The case-study heading and Work card title.                                                                                                                                   |
| `description`   | A short summary used on the Work card and in page metadata.                                                                                                                   |
| `organization`  | The organization name, or an appropriate public description.                                                                                                                  |
| `category`      | A descriptive label, such as `Developer tooling` or `Platform engineering`.                                                                                                   |
| `role`          | Your responsibilities or contribution.                                                                                                                                        |
| `technologies`  | A nonempty YAML list of technology names, without duplicates.                                                                                                                 |
| `workflow`      | Optional diagram configuration, described below. Remove the whole block if unnecessary.                                                                                       |

Text values must be nonempty, single-line strings of at most 4,000 characters. Quote YAML values containing a colon followed by a space, for example `title: "Release tooling: a shared approach"`. Do not add extra frontmatter fields such as `tags`, `date`, `order` or `aliases`; the published schema rejects unknown fields.

The slug determines the public URL: `/work/release-workflow-automation/`. The filename does not determine the URL. Keep a published slug stable; changing it removes the previous route after the next successful deployment, without creating a redirect. Work cards follow filename order, so naming files consistently also controls their listing order.

### Case-study body

Use exactly these headings, in this order, with at least one paragraph under each:

1. `## The problem` — What was difficult, and why did it matter?
2. `## My contribution` — What did you personally design, build or support?
3. `## The approach` — How did the solution work? What decisions or constraints shaped it?
4. `## The outcome` — What changed? Qualitative outcomes are useful; include numbers only when supported.

Do not add a `# Title` in the body; `title` in frontmatter supplies it. Paragraphs may wrap across lines, and blank lines separate paragraphs.

**Case-study bodies currently support plain prose only.** Do not use bullets, numbered lists, extra headings, bold or italic formatting, Markdown links, wikilinks, images, embeds, code, tables, blockquotes, callouts, HTML or Obsidian comments. The `technologies` and `workflow.steps` YAML lists are supported; body lists are not.

Inline arrows such as `controller -> service -> policy` and comparisons such as `retries > 0` are supported in body paragraphs.

The optional `workflow` renders a simple ordered diagram in one of the four sections. Set `section` to `problem`, `contribution`, `approach` or `outcome`, and provide **two to eight** single-line text values in `steps`. These are its only supported keys.

### Draft and published behavior

- `status: draft` excludes the note from Work, public case-study routes and the sitemap. Its narrative and other metadata can remain incomplete.
- A note without a publication status is also excluded. Use an explicit `draft` status to make the intent clear.
- `status: published` enables full validation and publication on the next successful build and deployment.
- Changing a published note back to `draft`, or deleting it, removes its Work card, route and sitemap entry on the next successful deployment.
- Invalid YAML, an unclosed frontmatter block, an invalid status or an oversized note can still fail a build even for unfinished content. Keep draft frontmatter valid.

The work directory supports up to 100 direct Markdown notes, including drafts. Each note must be at most 128 KiB.

## Resume

Edit **`resume.md` at the vault root**. It has no draft status: every successful production build publishes the validated resume and regenerates its PDF.

This is a complete example of the required structure. Replace the example identity and achievements with your own details.

```markdown
---
schema_version: 1
headline: Platform Engineer
linkedin: https://www.linkedin.com/in/example/
github: https://github.com/example
---

# Example Engineer

## Summary

I build development platforms and tooling that help teams deliver dependable software.

## Experience

### Platform Engineer

Employer: Example organization
Start: 2025-06
End: present
Location: Remote

- Built shared release tooling that made recurring delivery tasks easier to maintain.
- Worked with engineers to document and adopt the shared workflow.

### Software Engineer

Employer: Example organization
Start: 2023-01
End: 2025-06

- Automated a repeated documentation task for internal Python tools.

## Skills

### Platform and delivery

- Azure DevOps
- Git
- CI/CD

### Programming and tooling

- Python
- Bash
```

### Resume frontmatter

| Field            | Requirement                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| `schema_version` | Required; the number `1`.                                                                                        |
| `headline`       | Required; nonempty text such as `Platform Engineer`.                                                             |
| `email`          | Required unless `linkedin` is present. Use an address without `mailto:`.                                         |
| `linkedin`       | Required unless `email` is present. Use a full `https://linkedin.com/...` or `https://www.linkedin.com/...` URL. |
| `github`         | Optional full public GitHub URL. GitHub alone does not satisfy the contact requirement.                          |
| `website`        | Optional full public HTTP or HTTPS URL.                                                                          |
| `location`       | Optional public location text.                                                                                   |

Do not add other frontmatter keys. Omit unused optional fields instead of leaving them empty. All fields except `schema_version` must be text. URLs must be absolute public HTTP/HTTPS addresses without embedded credentials; local addresses and IP addresses are not supported.

### Resume sections and entries

Start the body with exactly one `# Name`. The required sections are `## Summary`, `## Experience` and `## Skills`, in that order. Optional sections follow them in this order: `## Selected Projects`, `## Education`, `## Certifications`. Use the exact spelling and capitalization. Omit unused optional sections entirely.

- **Summary:** one or more paragraphs.
- **Experience:** each role starts with `### Job title`. Use `Employer`, `Start`, `End` and optional `Location` fields in that order, before at least one top-level achievement bullet. List roles newest first by start date.
- **Skills:** each category starts with `### Category name`, followed by at least one top-level bullet.
- **Selected Projects:** each project starts with `### Project name`, an optional `Link` field, and at least one top-level achievement bullet.
- **Education:** each entry starts with `### Qualification`, a required `Institution` field and optional `Completed` field. No bullets.
- **Certifications:** each entry starts with `### Certification name`, required `Issuer`, then optional `Issued`, `Expires` and `Link` fields in that order. No bullets.

Dates use `YYYY` or `YYYY-MM`, such as `2025` or `2025-06`. Only an experience `End` may use lowercase `present`. An end date must not precede its start; a certification expiry must not precede its issue date. Put each field on its own line.

If needed, append these optional sections after Skills, removing any that do not apply:

```markdown
## Selected Projects

### Release tooling

Link: https://example.com/release-tooling

- Built a reusable release step and documented its configuration.

## Education

### Computer science degree

Institution: Example University
Completed: 2023

## Certifications

### Cloud credential

Issuer: Example provider
Issued: 2025-06
Expires: 2028-06
Link: https://example.com/credentials/example
```

Summary paragraphs and experience/project achievement bullets support inline Markdown such as `**bold**`, `*emphasis*`, inline code and `[link text](https://example.com)`. Resume links must use public HTTP/HTTPS destinations. Headings, metadata fields and skill items render as plain text. Use single-level bullets without nested lists. Images, embeds, Obsidian wikilinks, callouts, tables, code fences and raw HTML are not supported. Remove bracketed writing prompts such as `[describe the result]` before validation.

The HTML resume is available at `/resume/`. A production build generates `/resume/Zeus-Zaragoza-Resume.pdf` from the same rendered resume using print styles. The download link and generated PDF are available in the production build, including `npm run preview` after building; they are not generated by `npm run dev`.

## Local preview

From this portfolio repository, install the versions in `package-lock.json` with `npm ci` using a Node version supported by `package.json`. For a local sibling vault, create or update the ignored `.env` file:

```dotenv
RESUME_VAULT_DIR=../Zeus-Vault
```

Use **one source at a time**: remove or leave empty `RESUME_CONTENT_TOKEN` when using `RESUME_VAULT_DIR`. Put actual local settings in `.env`, not `.env.example`, and keep tokens out of notes and source control.

The local loader reads the **committed snapshot of the vault's local `master` branch**, even if another branch is checked out. Saving an Obsidian note or committing it only on a feature branch does not change that snapshot. Update local `master` from GitHub first if the content was edited on another device; the loader does not fetch or pull for you.

After your content is committed to local `master`, run:

```sh
npm run dev
```

Open `/resume/`, `/work/` and the new `/work/your-slug/` route using the local URL printed by Astro. After a new vault commit, refresh the page; restart the dev server if necessary. The server does not watch the external vault for automatic browser reloads.

To check the production pages and PDF:

```sh
npx playwright install --with-deps --only-shell chromium
npm run build
npm run preview
```

The browser install is a setup step, needed once per environment or after a Playwright browser update. `npm run build` validates the selected committed content and generates the PDF; it does not deploy. Preview serves the last successful build, so rebuild after content changes.

## Publishing

1. Write or update the notes in Obsidian. For a case study, replace the template text, complete all four sections and set `status: published` when ready.
2. Commit the intended files to the vault's **`master`** branch. A local commit is sufficient for local preview; publishing also requires pushing it to GitHub.
3. Push to `zgildo01/Zeus-Vault`. Its `.github/workflows/notify-portfolio.yml` watches `resume.md` and direct `portfolio/work/*.md` changes and requests a portfolio rebuild.
4. Check the **Notify portfolio of content changes** run in Zeus-Vault, then the **Portfolio build** run in astro-portfolio. A successful notification only confirms the request was sent.
5. Wait for the portfolio's validation, production content build, PDF generation, release checks and Cloudflare deployment to succeed. Only the portfolio's `main` code branch deploys production.
6. Check `/work/`, the case-study URL, `/resume/` and the resume download as appropriate.

Content-only changes do not need to be copied into this repository or merged through its code branches. The hosted build uses the portfolio code on `main` and content on the vault's `master`.

To unpublish a case study, change it to `status: draft` or delete its note, then commit and push. The live page remains until a successful replacement deployment completes. Invalid published content stops deployment, leaving the previous production site in place.

## How the site accesses content

Content is read **at build time**, rather than fetched from the private vault by visitors' browsers. Each build resolves the latest configured vault branch commit once, then reads both the resume and work notes at that same revision. You do not need to update a commit SHA manually. The selected source commit appears in the build log.

| Setting                    | Where it belongs                                                                              | Purpose                                                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESUME_VAULT_DIR`         | Ignored local `.env`                                                                          | Reads committed content from a local vault checkout.                                                                                          |
| `RESUME_CONTENT_TOKEN`     | astro-portfolio GitHub Actions **repository secret**; optional local `.env` for remote builds | A GitHub token with Contents read access to the private Zeus-Vault repository. Despite its name, it reads both resume and case-study content. |
| `PORTFOLIO_DISPATCH_TOKEN` | Zeus-Vault GitHub Actions **repository secret**                                               | Authorizes the vault notifier to request a rebuild in astro-portfolio. It does not supply the content.                                        |

The notification is a GitHub `repository_dispatch` event carrying a vault commit identifier, not the Markdown files. The portfolio receiver accepts `site_content_changed` and the legacy `resume_changed`; the notifier in the local vault checkout currently uses the legacy name. The loader resolves the configured branch when the build runs, so it may include newer commits than the notification that triggered it.

Pull-request validation uses synthetic content rather than the private vault. Trusted pushes to `develop` and `main`, manual runs on those branches, and the production dispatch flow use the configured private source; only `main` deploys.

The source identity is configured in [resumeContentSource.ts](src/config/resumeContentSource.ts) and [workContentSource.ts](src/config/workContentSource.ts). The publication rules are implemented by [parseResumeMarkdown.ts](src/lib/resume/parseResumeMarkdown.ts) and [parseWorkMarkdown.ts](src/lib/work/parseWorkMarkdown.ts). Build and deployment steps live in [portfolio-build.yml](.github/workflows/portfolio-build.yml).

## Troubleshooting

| Symptom                                                     | Check                                                                                                                                                          |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A new case study is missing locally                         | It is a direct `.md` file in `portfolio/work/`, is `published`, and is committed on the vault's local `master`. Refresh the route.                             |
| Local content is older than GitHub                          | Update the local vault's `master` branch; local source mode does not fetch GitHub.                                                                             |
| The live site has not changed                               | The vault commit was pushed to `master`, the notifier succeeded, and the corresponding portfolio build and deployment succeeded on `main`.                     |
| The notifier succeeded but the site did not update          | Inspect the separate Portfolio build run. Notification success does not prove validation or deployment succeeded.                                              |
| A published study fails validation                          | Check YAML types and unknown fields, the four exact headings, plain prose, unique slugs and the optional diagram's two-to-eight-step limit.                    |
| A draft fails the build                                     | Check its YAML syntax, closing frontmatter fence, status spelling and file size. Draft status skips publication validation, not file reading and YAML parsing. |
| A resume fails validation                                   | Check `schema_version`, email or LinkedIn, exact section order, ordered entry fields, dates and at least one bullet per role and skill category.               |
| Both content sources are configured                         | Set either `RESUME_VAULT_DIR` or `RESUME_CONTENT_TOKEN`, leaving the other empty.                                                                              |
| A case study is at an unexpected URL                        | The `slug` determines the URL, not the filename or title.                                                                                                      |
| The PDF is missing in development or looks stale in preview | Run a successful production build, then preview it. Development mode does not regenerate the PDF.                                                              |

Build failures report line numbers while intentionally omitting private source text. Work-note numbers refer to the Markdown files sorted by filename, including drafts. Correct the note, commit it to the source branch and retry. Do not paste tokens or private note contents into public build logs or issues.

## Dependency maintenance

Each Portfolio build run first applies available security fixes within the declared dependency ranges, installs the resulting lockfile with `npm ci`, and audits it. The same lockfile is then used by the production verification and trusted build jobs, so the dependency versions tested are the ones packaged for deployment. This also applies to builds triggered by vault content changes.

Fixes run on demand; there is no scheduled updater or automatic update PR. CI retains its resolved `package-lock.json` in the `portfolio-dependency-lock` run artifact for seven days and does not commit changes back to the repository. A later run resolves available fixes again. To save the fixes in source control, apply them locally and review the resulting diff:

```sh
npm run audit:fix
npm ci
npm run audit:dependencies
```

Run the full validation suite before releasing changed dependencies. Automatic fixing does not force upgrades outside the declared ranges. If a vulnerability has no compatible fix, the audit still blocks the build; review the dependency or its override explicitly rather than disabling the check.

SVGO 4 currently declares older selector dependencies. Its scoped overrides select `css-select` 7 and the patched `css-what` 8.x line starting at `8.1.0`. The selector upgrade allows a patched `domutils` 4 dependency. Selector matching, SVG styling and local references are covered by compatibility checks; reassess these overrides when SVGO adopts the patched dependencies directly.
