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

const databaseURL = process.env.DATABASE_PUBLIC_URL || process.env.DATABASE_URL
if (!databaseURL) {
  console.error('Saknar DATABASE_PUBLIC_URL (eller DATABASE_URL) – kan inte migrera och bygga.')
  process.exit(1)
}

const env = { ...process.env, DATABASE_URL: databaseURL }

for (const script of ['migrate', 'build']) {
  console.log(`\n> pnpm ${script}`)
  const result = spawnSync('pnpm', [script], { env, stdio: 'inherit', shell: true })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
