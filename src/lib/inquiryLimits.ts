// Delas av formuläret (webbläsaren) och servern – får inte importera serverkod

/** Stort nog för ett foto direkt från mobilen. Höj även bodySizeLimit i next.config.ts om den ändras. */
export const MAX_ATTACHMENT_MB = 10
export const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024

export const ACCEPTED_ATTACHMENT_TYPES = 'image/*,application/pdf'
