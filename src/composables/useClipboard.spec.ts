import { describe, expect, it, vi } from 'vitest'
import { useClipboard } from '@/composables/useClipboard'

describe('useClipboard', () => {
  it('writes the given text via the Clipboard API and flags copied', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const { copy, copied } = useClipboard()
    const result = await copy('Bulbasaur, Planta, Veneno, 6.9 kg, 0.7 m, Overgrow')

    expect(writeText).toHaveBeenCalledWith('Bulbasaur, Planta, Veneno, 6.9 kg, 0.7 m, Overgrow')
    expect(result).toBe(true)
    expect(copied.value).toBe(true)
  })

  it('falls back to execCommand when the Clipboard API rejects', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('permission denied'))
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const execCommand = vi.fn().mockReturnValue(true)
    document.execCommand = execCommand

    const { copy } = useClipboard()
    const result = await copy('fallback text')

    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(result).toBe(true)
  })
})
