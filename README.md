# Nästegården Snickerier

Hemsida och CMS för Nästegården Snickerier: handbyggda bord i massivt trä.

Publika sajten och adminpanelen ligger i samma Next.js-app:

- `/`: publika sajten
- `/admin`: Payload CMS, där ägaren redigerar innehåll

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Payload CMS 3](https://payloadcms.com) med Postgres (Supabase)
- [Tailwind CSS 4](https://tailwindcss.com)

## Kom igång

Krav: Node 24 (se `.node-version`, väljs automatiskt med [fnm](https://github.com/Schniz/fnm)) och pnpm.

```sh
pnpm install
cp .env.example .env   # fyll i DATABASE_URL och PAYLOAD_SECRET
pnpm dev
```

Öppna http://localhost:3000. Första gången du går till `/admin` skapar du admin-användaren.

## Skript

| Kommando              | Vad det gör                                   |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Startar dev-servern                           |
| `pnpm build`          | Produktionsbygge                              |
| `pnpm typecheck`      | TypeScript-kontroll                           |
| `pnpm lint`           | ESLint                                        |
| `pnpm generate:types` | Genererar `src/payload-types.ts` från config  |
| `pnpm test`           | Integrations- (Vitest) och e2e-tester (Playwright) |

## Struktur

```
src/
  app/
    (frontend)/   publika sidor
    (payload)/    Payload admin + API (genererat, rör sällan)
  collections/    Payload-collections
  payload.config.ts
tests/            Vitest + Playwright
assets/           källfiler: logotyper och design-mockups
```

## Git

- `main` (produktion) ← `dev` (staging) ← feature-branches via PR
- Commits enligt [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `chore:`, `docs:`
