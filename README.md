# Portfolio website

Built with [Astro](https://docs.astro.build) and [Tailwind](https://tailwindcss.com/docs).

## Run it

```sh
nvm use        # switches to the right Node version
npm install    # first time only
npm run dev    # prints a local address; updates as you save
```

Before publishing, run `npm test` and `npm run build`. The finished site goes in `dist/`.

## Edit content

All text lives in `src/content/`. No code changes needed.

- **Edit:** change the file and save.
- **Add:** copy a file in the same folder, rename it, and edit it. File names don't appear on the site.
- **Remove:** delete the file. A section with no files is hidden.

Each file has fields between the `---` lines and ordinary
[Markdown](https://www.markdownguide.org/cheat-sheet/) below them.

| File | Required fields | Optional fields |
|---|---|---|
| `profile.md` | `name`, `headline` | `links` |
| `experience/*.md` | `company`, `role`, `start` | `end`, `location` |
| `projects/*.md` | `title`, `order` | `technologies`, `links` |
| `education/*.md` | `school`, `degree`, `start` | `end` |

- **Dates** are written `2025-06-01`. Only the month and year are shown, so always use `01` as the day. With no `end`, the site shows "Present".
- **Order:** projects go from lowest `order` to highest. Experience and education go newest first.
- **Links** must start with `https://`, `mailto:`, or `/`.
- **Quotes:** put quotes around a field's text if it contains a colon, as in `title: "Chess: The App"`.
- **Files** such as a résumé go in `public/`. `public/resume.pdf` is linked as `/resume.pdf`.

Delete the line for any optional field you don't need. If a field is missing, misspelled, or invalid, the error names the file and the field.

## Where the code is

| File | Purpose |
|---|---|
| `src/content.config.ts` | Which fields each content type has |
| `src/pages/index.astro` | Loads content, sorts it, and sets the section order |
| `src/components/` | One file per section, plus `Links.astro` for lists of links |
| `src/layouts/Layout.astro` | The page around the content: title, metadata, width |
| `src/styles/global.css` | Loads Tailwind |
| `src/lib/dates.ts` | Formats dates (tested in `dates.test.ts`) |
| `astro.config.mjs` | Connects Tailwind to Astro |

## Add a field

1. Add it to the content type in `src/content.config.ts`.
2. Show it in the matching component with `{entry.data.yourField}` (in `Profile.astro`, `{profile.data.yourField}`).

## Add a section

For example, "Awards":

1. Create `src/content/awards/` with a Markdown file in it.
2. In `src/content.config.ts`, copy the `projects` block, rename it `awards`, change its folder and fields, and add `awards` to the `collections` line at the bottom.
3. Copy `src/components/Projects.astro` to `Awards.astro`. Change `'projects'` to `'awards'`, the heading, and the fields shown.
4. In `src/pages/index.astro`, import `Awards`, copy the `const projects = ...` line (including its sorting) and change both names to `awards`, then add `<Awards entries={awards} />` where you want it.
