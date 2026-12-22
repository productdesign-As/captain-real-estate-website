# Captain Real Estate Website: Developer Handoff

A reference package for the team building the Captain Real Estate Group website. You build in your own repository and
hosting; nothing here is connected to a live service.

| Folder | What it is |
| --- | --- |
| `nextjs/` | Next.js reference build of every page. Use it as a starting point or as a reference. |
| `prototype/` | Exact copy of the approved prototype (plain HTML, CSS and JavaScript), artifact version `1797974674-9da1`, December 22, 2026. Includes its `CHANGELOG.md`. |
| `docs/` | How everything should behave, and what is still a stand-in. |

- Live prototype: https://claude.ai/artifact/He9xrUVHY69tDhEEuXCfab (the source of truth for design)
- Figma: https://www.figma.com/design/1ACmVpj5gUQUTapfdz1NMy

## Run the Next.js Build

Needs Node.js 20.9 or newer.

```bash
cd nextjs
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

`.env.example` lists the settings. `NEXT_PUBLIC_PROTOTYPE_TOOLS=off` hides the review switches and sample log-ins.

To open the prototype, serve its folder: `cd prototype && python3 -m http.server 3200`.

## Read These First

1. [Forms](docs/forms.md): every field, rule, message and destination.
2. [What Is Simulated](docs/simulated-features.md): log-in, document locking and Project Admin.
3. [Remove Before Launch](docs/remove-before-launch.md): the checklist, and the decisions still open.
4. [Pages and Differences](docs/pages.md): routes, Figma frames, and where the build differs from the prototype.
5. [Data](docs/data.md), [Tokens](docs/tokens.md), [Components](docs/components.md), [Motion](docs/motion.md)
