// Delas av formuläret (webbläsaren) och servern – får inte importera serverkod

/** Vercel tar emot max 4,5 MB per anrop, så bilagan får vara högst 4 MB */
export const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024

export const ACCEPTED_ATTACHMENT_TYPES = 'image/*,application/pdf'
