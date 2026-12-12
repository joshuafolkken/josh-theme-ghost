# josh-theme-ghost

The Ghost in the Shell theme for kit's `run:board`, as an add-on package. Value `ghost`; aliases `gits`, `shell`.

## Install

```sh
pnpm add -D @joshuafolkken/josh-theme-ghost
pnpm josh run:board --theme ghost
```

The web board (`run:board --serve`) needs `pnpm josh run:board:build` after installing. Details: kit's `docs/board-theme-install.md`.

## Dev loop

kit finds this repository's own package by its name and imports its built JS through `exports`.

```sh
pnpm install
pnpm build          # or `pnpm dev` (tsc --watch) in a second terminal
pnpm josh run:board --theme ghost
```

Restart `run:board` after each build. `/` opens demo mode; `--timing` measures frame time.

## Tests

```sh
pnpm typecheck
pnpm test
```

`src/motion.test.ts` runs kit's `motion_suite` (7 board sizes × every scene); `src/boundary.test.ts` keeps the sources on kit's API entry. Writing a theme: kit's `docs/board-theme-authoring.md`.
