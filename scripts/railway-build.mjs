// Byggsteg på Railway: migrera databasen och bygg sedan appen.
//
// Under bygget kan Railway inte nå det privata nätverket (*.railway.internal), som appen
// använder i drift via DATABASE_URL. Därför körs både migrationerna och bygget (som
// förrenderar sidor med data från Payload) mot databasens publika adress,
// DATABASE_PUBLIC_URL. Den finns bara under det här skriptet – appen i drift använder
// fortfarande den privata adressen.
//
// Migrationerna körs före bygget, precis som i CI, så att förrenderingen ser det nya schemat.
// Bygget anropar next build direkt (inte pnpm build) för att kunna sätta egna minnesgränser.
import { spawnSync } from 'node:child_process'

const source = process.env.DATABASE_PUBLIC_URL ? 'DATABASE_PUBLIC_URL' : 'DATABASE_URL'
const databaseURL = process.env[source]

// En referens i Railway som inte hunnit fyllas i kan ge en halv sträng (t.ex. bara
// "?sslmode=no-verify"). pg tolkar den då som värden "base" – stoppa hellre med ett tydligt fel.
let host
try {
  const url = new URL(databaseURL ?? '')
  if (!/^postgres(ql)?:$/.test(url.protocol) || !url.hostname) throw new Error()
  host = `${url.hostname}:${url.port || 5432}`
} catch {
  console.error(
    `${source} är inte en giltig postgresql://-adress. ` +
      'Kontrollera variablerna i Railway (och att Postgres har publik åtkomst) och deploya om.',
  )
  process.exit(1)
}

// Skriv bara ut värden och port – aldrig lösenordet
console.log(`Databas för migrering och bygge: ${host} (från ${source})`)

// Railways byggmaskin har mindre minne än en utvecklardator. Nexts standard (en worker per
// kärna, var och en med package.jsons heap på 8 GB) fick bygget att dödas utan felmeddelande
// när sidornas data samlades in. Här körs en worker med en heap som får plats.
const env = { ...process.env, DATABASE_URL: databaseURL }
const buildEnv = {
  ...env,
  NODE_OPTIONS: '--no-deprecation --max-old-space-size=3072',
  NEXT_BUILD_CPUS: '1',
}

const steps = [
  { label: 'pnpm migrate', args: ['migrate'], env },
  { label: 'next build', args: ['exec', 'next', 'build'], env: buildEnv },
]

for (const step of steps) {
  console.log(`
> ${step.label}`)
  const result = spawnSync('pnpm', step.args, {
    env: step.env,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (result.signal) {
    // SIGKILL utan annan förklaring betyder nästan alltid att minnet tog slut
    console.error(`${step.label} avbröts av signalen ${result.signal}`)
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(`${step.label} misslyckades (exit ${result.status})`)
    process.exit(result.status ?? 1)
  }
}
