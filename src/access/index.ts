import type { Access } from 'payload'

export const anyone: Access = () => true

export const nobody: Access = () => false

export const authenticated: Access = ({ req: { user } }) => Boolean(user)

/** Inloggade ser allt, besökare bara publicerade dokument */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}
