/**
 * En relation från Payload är ett objekt om den hämtats (depth ≥ 1), annars ett id –
 * och i utkast kan den vara null. Obs: `typeof null === 'object'`, därav den här hjälpen.
 */
export function populated<T extends object>(value: T | number | null | undefined): T | null {
  return value !== null && typeof value === 'object' ? value : null
}
