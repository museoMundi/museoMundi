# Museo Mundi

**A free, open-source digital museum of art history — in English and Spanish.**
[museomundi.com](https://museomundi.com)

## What we are

Museo Mundi is a museum you can walk through from your browser. Each art movement is a **room**: real public-domain artworks, short texts anyone can follow, scroll animations that show what the text is explaining, and a small hands-on **lab** where you try the idea yourself.

There are no accounts, no ads and no paywall. Your visits are stamped on a museum ticket that stays in your own browser.

Ten rooms are open, in two routes:

| Route | Room | Lab |
| --- | --- | --- |
| From the cave to the cathedral | Cave art | **The torch** — light the Altamira bison with a flame (WebGL2) |
| | Ancient Egypt | **The canon** — the views and the 18-square grid of an Egyptian figure |
| | Classical Greece | **Contrapposto** — shift the weight onto one leg |
| | Ancient Rome | **The mosaic** — turn a Fayum portrait into tesserae |
| | Gothic | **The stained glass** — move the sun and watch the coloured light on the floor |
| Five centuries to learn how to look | Renaissance | **Vanishing lines** — build a room in one-point perspective |
| | Baroque | **The candle** — light a still life with a flame (WebGL2) |
| | Impressionism | **The magnifier** — see the loose brushstrokes in Monet’s *Water Lilies* |
| | Post-Impressionism | **The dots** — watch your eye mix Seurat’s colours |
| | Abstraction & Bauhaus | **The grid** — compose like Mondrian and find the balance |

The movements index already covers the whole timeline, from cave painting to the twentieth century. The other movements are marked “coming soon” until their rooms are written.

## Why

Art is how people have told who they are since the Stone Age. Most of that history is locked behind expensive books, dense academic writing, or museum websites that only show a catalogue.

Museo Mundi is meant to be the opposite:

- **Free and open to everyone**: no sign-up, readable on any phone.
- **Real works, not illustrations**: every image is a public-domain or CC0 photograph of the actual artwork, with its source credited.
- **Explained by showing**: each animation and lab exists to make one idea visible, such as perspective, chiaroscuro, optical mixing or balance.
- **Bilingual from day one**: every text exists in Spanish and English.
- **Open source**: the code (MIT), the texts (CC BY 4.0) and the list of works are all here, so anyone can learn from them, fix them or add a room.

## How to contribute

Contributions of every size are welcome, and you don't need to be a developer.

### Ways to help

- **Report a mistake.** A wrong date, a misattributed painting, a typo, a broken animation, a contrast problem: open an [issue](https://github.com/museoMundi/museoMundi/issues) and say where you saw it.
- **Improve a text or a translation.** Room texts live in `src/content/capsules/` and site copy in `src/i18n/dictionaries/`. Keep them short, plain and accurate, and change both languages.
- **Suggest or add a public-domain work.** Add an entry to `content/works.source.json` (see [Artworks](#artworks)).
- **Write a new room.** Pick a movement marked “coming soon” in `src/content/movements.ts`, and open an issue first so we can agree on the works, the story and the lab.
- **Accessibility and performance.** Keyboard access, screen readers, reduced motion and slow phones all matter here.

### Workflow

1. Fork the repo and create a branch: `git checkout -b room/cubism` or `fix/baroque-typo`.
2. Make your change and run `pnpm lint` and `pnpm build`.
3. Check your change in the browser in **both languages** (`/es/...` and `/en/...`), on a phone-sized screen, and with *reduce motion* turned on.
4. Open a pull request that explains what you changed and why. For visual changes, attach a screenshot.

### Guidelines

- **Facts need a source.** For dates, attributions and anecdotes, link the museum page or a reliable reference in your pull request.
- **Only public-domain or CC0 images.** No exceptions, even for a “temporary” placeholder.
- **Every animation has to explain something.** Motion should show what the text is saying. All motion must respect `prefers-reduced-motion`, and every lab needs a still fallback.
- **Accessible by default**: readable contrast, visible focus, keyboard support and real alt text.
- **No tracking, no accounts, no third-party scripts.**

## Documentation

Everything a contributor (or an AI agent) needs is in [`docs/`](docs/README.md), in Spanish: architecture, how artworks are sourced, how to build a room step by step, the motion engine and labs, the design skills, the verification checklist and the roadmap.

## Run it locally

Requirements: Node 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm build
```

Spanish URLs are rewritten to the English route folders in `src/proxy.ts` (`/es/movimientos` → `/es/movements`).

### Artworks

Every work is listed in `content/works.source.json` with its source (`met`, `aic` or `commons`), its ID, and its title, artist and date in both languages. Then run:

```bash
pnpm works            # downloads only what is missing
pnpm works --force    # downloads everything again
pnpm works:find met "Hokusai" --dept 6   # search public-domain candidates (met | aic | commons)
```

The script checks the licence through each source's API (The Met, Art Institute of Chicago, Wikimedia Commons) and rejects anything that is not public domain or CC0. It writes optimised `webp` sizes to `public/works/` and the metadata to `src/content/works.json`.

### Project structure

```
src/app/[lang]/            pages: home, movements index, rooms
src/content/               movements, room texts (capsules), artwork metadata
src/components/capsule/    one component per room
src/components/client/     motion engine, labs, WebGL
src/styles/                design tokens, components, per-room styles
scripts/fetch-works.mjs    artwork download and licence check
```

To add a room:
1. Write its texts in `src/content/capsules/<id>.ts`.
2. Build its component in `src/components/capsule/`.
3. Register it in `src/app/[lang]/movements/[slug]/page.tsx`.

### Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 with per-era design tokens, [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling, and plain WebGL2 (no libraries) for the light and dot labs.

## License

- **Code**: [MIT](LICENSE).
- **Texts** (room texts, site copy, movement descriptions, in both languages): [CC BY 4.0](LICENSE-CONTENT.md). You can reuse and adapt them anywhere, as long as you credit Museo Mundi.
- **Artwork images**: public domain or CC0, as stated by each source (see Credits).
- **Fonts**: SIL Open Font License 1.1.

By opening a pull request, you agree that your code is released under MIT and your texts under CC BY 4.0.

## Credits

Artwork images come from [The Metropolitan Museum of Art](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access), the [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) and [Wikimedia Commons](https://commons.wikimedia.org/). They are all public domain or CC0 and credited on each page. The fonts are open-licence typefaces.
