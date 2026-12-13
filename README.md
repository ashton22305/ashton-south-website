# Portfolio website

Built with [Astro](https://docs.astro.build) and [Tailwind](https://tailwindcss.com/docs).

## Run it

```sh
nvm use        # switches to the right Node version
npm install    # first time only
npm run dev    # prints a local address; updates as you save
```

## Publish changes

`main` is protected, so every change goes through a pull request:

```sh
git switch -c my-change     # start a branch
# edit and commit as usual
git push -u origin my-change
gh pr create --fill         # or open the pull request on GitHub
```

GitHub builds the site on every pull request, and it can only be merged once that `build` check passes. Merging publishes the site to https://ashtonsouth.me within a few minutes. To check a change locally first, run `npm test` and `npm run build`.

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
| `experience/*.md` | `company`, `role`, `start` | `end`, `location`, `website` |
| `projects/*.md` | `title`, `order` | `technologies`, `links` |
| `education/*.md` | `school`, `degree`, `start` | `end` |

- **Dates** are written `2025-06-01`. Only the month and year are shown, so always use `01` as the day. With no `end`, the site shows "Present".
- **Order:** projects go from lowest `order` to highest. Experience and education go newest first.
- **Links in text** use Markdown: `[Food Recovery Network](https://org.osu.edu/osufrn/)`; for bold link text, put the `**` inside the brackets.
- **Links** must start with `https://`, `mailto:`, or `/`. Add `icon: github`, `icon: linkedin`, or `icon: email` to show that icon instead of the label.
- **Quotes:** put quotes around a field's text if it contains a colon, as in `title: "Chess: The App"`.
- **Subheadings** within an entry start with `####`, as in `education/ohio-state.md`.
- **Files** such as a résumé go in `public/`. `public/resume.pdf` is linked as `/resume.pdf`.

Delete the line for any optional field you don't need. If a field is missing, misspelled, or invalid, the error names the file and the field.

## Where the code is

| File | Purpose |
|---|---|
| `src/content.config.ts` | Which fields each content type has |
| `src/pages/index.astro` | Loads content, sorts it, and sets the section order |
| `src/components/` | One file per section, plus `Links.astro` for lists of links |
| `src/icons/` | Link icons (Font Awesome Free, CC BY 4.0) |
| `src/layouts/Layout.astro` | The page around the content: title, metadata, width |
| `src/styles/global.css` | Loads Tailwind |
| `src/lib/dates.ts` | Formats dates (tested in `dates.test.ts`) |
| `astro.config.mjs` | Connects Tailwind to Astro and sets the site address |
| `.github/workflows/build.yml` | Builds every pull request, and publishes `main` to GitHub Pages |

## Add an icon

1. Put the SVG file in `src/icons/`, such as `src/icons/devpost.svg`. Set its colour inside the file with `fill="#…"`.
2. Add its name (`devpost`) to the `icon` list in `src/content.config.ts`.
3. Use it in a content file with `icon: devpost`.

## Add a field

1. Add it to the content type in `src/content.config.ts`.
2. Show it in the matching component with `{entry.data.yourField}` (in `Profile.astro`, `{profile.data.yourField}`).

## Add a section

For example, "Awards":

1. Create `src/content/awards/` with a Markdown file in it.
2. In `src/content.config.ts`, copy the `projects` block, rename it `awards`, change its folder and fields, and add `awards` to the `collections` line at the bottom.
3. Copy `src/components/Projects.astro` to `Awards.astro`. Change `'projects'` to `'awards'`, the heading, and the fields shown.
4. In `src/pages/index.astro`, import `Awards`, copy the `const projects = ...` line (including its sorting) and change both names to `awards`, then add `<Awards entries={awards} />` where you want it.
