import { describe, expect, it } from 'vitest'
import { isInternalPath } from '@/lib/preview'

describe('isInternalPath', () => {
  it('godkänner sökvägar på sajten', () => {
    expect(isInternalPath('/')).toBe(true)
    expect(isInternalPath('/mobler/soffbord-i-ask')).toBe(true)
  })

  it('stoppar tomma värden och andra sajter', () => {
    for (const path of [
      null,
      undefined,
      '',
      'mobler',
      '//evil.example',
      '/\\evil.example',
      'https://evil.example',
    ]) {
      expect(isInternalPath(path)).toBe(false)
    }
  })
})
