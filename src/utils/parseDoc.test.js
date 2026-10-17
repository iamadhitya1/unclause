import { describe, it, expect } from 'vitest'
import { truncateText } from './parseDoc'

describe('truncateText', () => {
  it('returns short text unchanged', () => {
    expect(truncateText('hello world')).toBe('hello world')
  })

  it('does not truncate text exactly at the limit', () => {
    const text = 'a'.repeat(100)
    expect(truncateText(text, 100)).toBe(text)
  })

  it('truncates text over the limit and appends a notice', () => {
    const text = 'a'.repeat(150)
    const result = truncateText(text, 100)
    expect(result.startsWith('a'.repeat(100))).toBe(true)
    expect(result).toContain('[Document truncated for analysis]')
    expect(result.length).toBeGreaterThan(100)
  })

  it('uses the default 120000-char limit when none is given', () => {
    const shortText = 'a'.repeat(500)
    expect(truncateText(shortText)).toBe(shortText)
  })
})
