// Byggsteg på Railway: migrera databasen och bygg sedan appen.
//
// Under bygget kan Railway inte nå det privata nätverket (*.railway.internal), som appen
// använder i drift via DATABASE_URL. Därför körs både migrationerna och bygget (som
// förrenderar sidor med data från Payload) mot databasens publika adress,
// DATABASE_PUBLIC_URL. Den finns bara under det här skriptet – appen i drift använder
// fortfarande den privata adressen.
//
// Migrationerna körs före bygget, precis som i CI, så att förrenderingen ser det nya schemat.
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

const env = { ...process.env, DATABASE_URL: databaseURL }

for (const script of ['migrate', 'build']) {
  console.log(`\n> pnpm ${script}`)
  const result = spawnSync('pnpm', [script], { env, stdio: 'inherit', shell: true })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
