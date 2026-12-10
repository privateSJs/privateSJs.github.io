# privatesjs.github.io

My personal site: who I am, what I do after work and what I've built. Live at **https://privatesjs.github.io**.

Built with Vite, React 19, TypeScript, TanStack Router, Tailwind CSS 4, motion and i18next (Polish and English).

## Run it locally

You need Node 24+ and pnpm (`scoop install pnpm`).

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm dev --host   # also open it from your phone on the same Wi-Fi
```

## Checks

These run in CI on every pull request, so run them before you push:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Where things live

| What                              | Where                                  |
| --------------------------------- | -------------------------------------- |
| Pages (one file per URL)          | `src/routes/`                          |
| Page content and components       | `src/features/<page>/`                 |
| All texts, in both languages      | `src/locales/{pl,en}/translation.json` |
| Projects, photos, tools, menu     | `src/content/`                         |
| Shared layout and small UI pieces | `src/components/`                      |
| Photos                            | `public/photos/`                       |

To add a project: add a line in `src/content/projects.ts` and its title in both locale files.

Raw photos and videos go to `media-inbox/`. That folder is not committed. Only resized copies in `public/` are.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com), so my email never shows up on the site. The access key is a repository secret called `VITE_WEB3FORMS_KEY`. For local testing put it in `.env.local`, which git ignores.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Pull requests only run the checks.

GitHub Pages can't route single-page apps on its own, so the build copies `index.html` to `404.html`. That way direct links like `/about` still work.
