import { describe, expect, test } from 'bun:test'

import {
  createTokens,
  defaultTokens,
  tokensToCssText,
  tokensToCssVars
} from '../tokens'

describe('createTokens', () => {
  test('fusionne une surcharge partielle', () => {
    const tokens = createTokens({ color: { primary: '#e11d48' } })

    expect(tokens.color.primary).toBe('#e11d48')
    expect(tokens.color.surface).toBe(defaultTokens.color.surface)
    expect(tokens.radius.md).toBe(defaultTokens.radius.md)
  })

  test('ne mute pas les tokens par défaut', () => {
    createTokens({ color: { primary: '#000000' } })

    expect(defaultTokens.color.primary).toBe('#2563eb')
  })
})

describe('tokensToCssVars', () => {
  test('génère les variables par groupe en kebab-case', () => {
    const vars = tokensToCssVars()

    expect(vars['--rt-color-primary']).toBe(defaultTokens.color.primary)
    expect(vars['--rt-color-danger-muted']).toBe('#fef2f2')
    expect(vars['--rt-space-1']).toBe('0.25rem')
    expect(vars['--rt-radius-full']).toBe('9999px')
    expect(vars['--rt-z-index-modal']).toBe(defaultTokens.zIndex.modal)
  })

  test('expose les fonds teintés de chaque état', () => {
    const { color } = createTokens()

    expect(color.successMuted).toBe('#f0fdf4')
    expect(color.warningMuted).toBe('#fffbeb')
    expect(color.dangerMuted).toBe('#fef2f2')
  })

  test('respecte un préfixe personnalisé', () => {
    expect(tokensToCssVars(defaultTokens, 'dj')['--dj-color-border']).toBe(
      defaultTokens.color.border
    )
  })
})

describe('tokensToCssText', () => {
  test('produit une règle CSS exploitable', () => {
    const css = tokensToCssText(createTokens({ color: { danger: '#b91c1c' } }))

    expect(css.startsWith(':root {')).toBe(true)
    expect(css).toContain('--rt-color-danger: #b91c1c;')
    expect(css.trimEnd().endsWith('}')).toBe(true)
  })
})
