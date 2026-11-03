# Nästegården Snickerier

Hemsida och CMS för Nästegården Snickerier: handbyggda bord i massivt trä.

Publika sajten och adminpanelen ligger i samma Next.js-app:

- `/`: publika sajten
- `/admin`: Payload CMS, där ägaren redigerar innehåll

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Payload CMS 3](https://payloadcms.com) med Postgres (Supabase i dev, Railway i produktion)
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

| Kommando              | Vad det gör                                        |
| --------------------- | -------------------------------------------------- |
| `pnpm dev`            | Startar dev-servern                                |
| `pnpm build`          | Produktionsbygge                                   |
| `pnpm build:railway`  | Migrering + bygge på Railway (se Drift)            |
| `pnpm typecheck`      | TypeScript-kontroll                                |
| `pnpm lint`           | ESLint                                             |
| `pnpm generate:types` | Genererar `src/payload-types.ts` från config       |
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

## Drift (Railway)

Produktionen körs på [Railway](https://railway.com) i projektet `nastegarden` (EU West).
Där finns två tjänster:

- **web**: den här appen. Den deployas automatiskt från `main` när CI är grön.
  Konfigurationen ligger i `railway.json`.
- **Postgres**: Railways databas.

Så här går en deploy till:

1. **Bygge:** `pnpm build:railway` (`scripts/railway-build.mjs`) kör först `pnpm migrate` och
   sedan `next build` (med en worker och 3 GB heap), båda mot databasens **publika** adress.
   Railways privata nät går inte att nå under bygget, och bygget förrenderar sidor med data
   från Payload.
2. **Start:** `pnpm start`. Appen ansluter via det privata nätet.
3. **Healthcheck:** `/` måste svara innan trafiken flyttas till den nya versionen.

Bygg- och startkommandot står både i `railway.json` och i tjänstens Settings
(Custom Build/Start Command). En gång lästes `railway.json` inte, och då föll bygget tillbaka
på `pnpm run build`.

**Byggcachen är avstängd (`NO_CACHE=1`).** Railpack återanvänder ett byggsteg när koden inte har
ändrats. Bygget beror också på innehållet i databasen, så en redeploy gav annars tillbaka
gamla förrenderade sidor. Sidor som byggs om efter en publicering sparas bara på containerns
disk. Därför byggs alla sidor dessutom om i bakgrunden när de är äldre än 5 minuter
(`revalidate` i `src/app/(frontend)/layout.tsx`).

Uppladdade filer ligger på en **volym** som är monterad på `/data` i tjänsten web.
Volymen gör att varje deploy ger några sekunders avbrott, och tjänsten kan bara köras på en
instans.

### Miljövariabler i tjänsten web

| Variabel                       | Värde                                                            |
| ------------------------------ | ---------------------------------------------------------------- |
| `DATABASE_URL`                 | `${{Postgres.DATABASE_URL}}` (privat)                            |
| `DATABASE_PUBLIC_URL`          | `${{Postgres.DATABASE_PUBLIC_URL}}` (bara bygget)                |
| `PAYLOAD_SECRET`               | egen, lång slumpsträng. Inte samma som i dev                     |
| `NEXT_PUBLIC_SERVER_URL`       | sajtens adress, utan `/` på slutet. Kräver ny deploy vid ändring |
| `MEDIA_DIR`                    | `/data/media`                                                    |
| `SUBMISSION_FILES_DIR`         | `/data/submission-files`                                         |
| `ALLOW_INDEXING`               | `true` först när den riktiga domänen är på plats                 |
| `NO_CACHE`                     | `1`: stänger av Railpacks byggcache (se ovan)                    |
| `RESEND_API_KEY`, `EMAIL_FROM` | när avsändardomänen är verifierad                                |

### Schemaändringar

Kör `pnpm migrate:create <namn>` lokalt och committa migrationen. Den körs automatiskt
vid nästa deploy. Migrationerna körs innan den nya versionen är igång, så de ska bara
**lägga till** saker. Ta bort kolumner först i en senare release.

## Git

- `main` (produktion, deployas till Railway) ← `dev` ← feature-branches via PR
- Commits enligt [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `chore:`, `docs:`
