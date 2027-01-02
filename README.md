# Lespa Portfolio

Portfolio for Mbah Lesky (Lespa), with dark and light themes. Next.js App Router,
JavaScript (no TypeScript in `src/`), Tailwind CSS, Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## The home page

Sections in order: Hero, Selected Work, What I Do, Process, About, Lexa, Contact.
Keep it short: each section says one thing once, and the detail lives on `/work`,
`/services` and `/products`. `workRefresh.picks` in `src/content/copy.js` chooses
the four projects shown. A new project needs a case study in `caseStudies.js`.

## Where things live

| Path | Holds |
|---|---|
| `src/app/page.jsx` | Fetches the Sanity content; `src/components/HomeShell.jsx` composes the sections. |
| `src/app/layout.jsx` | Fonts, metadata, the persistent footer. |
| `src/app/globals.css` | Every design token, as CSS variables from `docs/core-visual.md`. |
| `tailwind.config.ts` | Maps Tailwind tokens onto those variables. No hex literals. |
| `src/content/copy.js` | Every word on the page, verbatim from the locked copy doc. |
| `src/content/products.js` | The apps on `/products`. To publish an update, replace the APK in `public/products/` and edit `release`. |
| `src/content/services.js` | The services at `/services`, one page each. |
| `src/content/projects.js` | The six projects, their per-project brand colours and live URLs. |
| `src/components/sections/` | One component per section. |
| `src/components/shared/` | Typewriter, cursor-follow, scroll reveal, pattern backdrop, emphasis. |

## Conventions

- **No colour literals in components.** Components use Tailwind tokens; the tokens
  resolve to CSS variables in `globals.css`. Translucent shades are their own
  tokens (`accent-soft`, `project-soft`) because Tailwind's slash-opacity syntax
  cannot apply to a hex-valued custom property.
- **8px spacing scale only** (4px for micro-adjustment), per `docs/core-visual.md`.
- **Copy changes start in `docs/lespa-restructure-copy.md`,** then land in
  `src/content/copy.js`. That document is locked; nothing is paraphrased.
- **The hero's reveal rhythm lives in the copy, not the component.**
  `hero.headlineSegments` and `hero.roleSegments` are the typing beats;
  `hero.subtextPhrases` are the phrases the subtext arrives in. Each list joins
  back to its sentence, so regrouping cannot drop or alter a word. Timing knobs
  are the labelled block at the top of `Hero.jsx`.
- **Selected Work themes per project.** Each card scopes its own `--project`
  colour, and its title, tags, link and hover glow read from it rather than the
  site green. A project renders a link only where a live URL exists.
- **One gradient for the whole page.** It is painted once on `body`, fixed to the
  viewport, so no seam appears at a section boundary. Sections are transparent;
  anything that needs to read as a surface uses `.glass` over it. A fixed
  pointer-reactive wash (`BackdropField`) sits above the gradient and below the
  content, and swells while the pointer is dragged.
- **Sections snap.** `scroll-snap-type: y proximity` on `html`, `.snap-section` on
  each section. Proximity rather than mandatory, so sections taller than the
  viewport still scroll freely.
- **Cards vs. blended backgrounds are never the same treatment.** The About photo
  and the Selected Work images are cards. Everything else — the pattern on Intro,
  What I Do and Process, and the split design/code compositions behind the Hero
  and About — is blended into the background with no border and no shadow.

## Outstanding

Every image slot holds a real existing Lespa image chosen to fit it — there are
no placeholder frames anywhere. Slots still waiting on their intended asset carry
a `// TODO: asset needed —` comment naming the item in
`docs/lespa-restructure-assets.md`: four Process step images (Reach Out uses the
sample exchange instead), updated project
mockups, the final About portrait and split-background fragments, the tool icon
set, and the social icon set.

The contact section's email is the personal address on file, marked
`TODO: confirm` in `src/content/copy.js`.

The contact form validates on both sides but does not deliver yet —
`src/app/api/contact/route.js` logs and acknowledges. Wire a mail provider and
test end to end before launch.

## Download counts

Each app's Download button goes to `/download/<app>/<platform>`, which counts the
download and sends the visitor to the file. Share that link too: a link straight
to the file in `/products/` isn't counted. Add `?utm_source=whatsapp` (or another
name from `src/lib/source.js`) to a link you post to see what it brought in.

The totals are at `/stats`, by day, app, country and source. It opens with the
password in `STATS_PASSWORD`; until that is set, nobody can open it. The counts
live in Sanity as `downloadCount` documents and need `SANITY_API_WRITE_TOKEN`.
They hold no names, IP addresses or visitor ids. Preview sites count separately.

## App feedback

Each app's page has a form for a star rating and a comment. Send people to
`/products/<app>#feedback`. Every entry is emailed to `CONTACT_TO_EMAIL` and kept
in Sanity as an `appFeedback` document, which needs `SANITY_API_WRITE_TOKEN`.

Nothing shows on the site until it is published at `/stats/feedback`, which opens
with the `/stats` password. Entries the sender marked private can't be published,
and the contact they leave is never shown. Preview sites keep theirs separately.

## SEO

Every product, service and case study has its own page, so each can rank for its
own search: `/products/[slug]`, `/services/[slug]` and `/work/[slug]`.

- **The words live with the content.** Each entry in `products.js`,
  `services.js` and `caseStudies.js` has `heading` (visible in the H1) and `seo`
  (title and description in search results). Keep titles under about 50
  characters, since " | Lespa" is added, and descriptions under 160.
- **A new entry is enough.** The page, sitemap entry, share card and structured
  data all come from it.
- **Share cards draw themselves.** The `share.jpg` route beside a product or
  service page makes its link preview from the icon, screenshots and heading
  (`src/lib/shareCard.jsx`). Case studies use their cover image.
- `src/lib/seo.js` holds `pageMetadata()` and the JSON-LD builders. The layout
  adds Person, business and WebSite to every page; each page adds its own.

See `docs/README.md` for what each remaining document is for.
