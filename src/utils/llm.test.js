import { describe, it, expect, vi, afterEach } from 'vitest'
import { getRisks } from './llm'

function mockGroqResponse(content) {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ choices: [{ message: { content } }] }),
    })
  )
}

describe('getRisks JSON extraction', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('parses a clean JSON array response', async () => {
    mockGroqResponse('[{"title":"Auto-renewal","explanation":"Renews without notice","level":"HIGH"}]')
    const risks = await getRisks('groq', 'key', 'model', 'doc text')
    expect(risks).toHaveLength(1)
    expect(risks[0].level).toBe('HIGH')
  })

  it('extracts JSON even when the model wraps it in markdown/prose', () => {
    return (async () => {
      mockGroqResponse(
        'Here is the analysis:\n```json\n[{"title":"Liability cap","explanation":"None found","level":"MEDIUM"}]\n```'
      )
      const risks = await getRisks('groq', 'key', 'model', 'doc text')
      expect(risks).toEqual([{ title: 'Liability cap', explanation: 'None found', level: 'MEDIUM' }])
    })()
  })

  it('returns an empty array when the response has no JSON array', async () => {
    mockGroqResponse('Sorry, I could not analyze this document.')
    const risks = await getRisks('groq', 'key', 'model', 'doc text')
    expect(risks).toEqual([])
  })

  it('returns an empty array when the extracted text is malformed JSON', async () => {
    mockGroqResponse('[{"title": "Broken", "explanation": unquoted}]')
    const risks = await getRisks('groq', 'key', 'model', 'doc text')
    expect(risks).toEqual([])
  })
})
