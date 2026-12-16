import { describe, expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

import { ThemeProvider } from '../theme'
import { createTokens } from '../tokens'

describe('ThemeProvider', () => {
  test('pose les variables du thème sur le conteneur', () => {
    const html = renderToStaticMarkup(
      <ThemeProvider
        className="app"
        tokens={{ color: { primary: '#16a34a' } }}
        style={{ minHeight: '100dvh' }}
      >
        <span>contenu</span>
      </ThemeProvider>
    )

    expect(html).toContain('data-rt-theme')
    expect(html).toContain('class="app"')
    expect(html).toContain('--rt-color-primary:#16a34a')
    expect(html).toContain('--rt-color-surface:#ffffff')
    expect(html).toContain('min-height:100dvh')
  })

  test('accepte un thème complet et un autre élément hôte', () => {
    const html = renderToStaticMarkup(
      <ThemeProvider
        as="main"
        theme={createTokens({ color: { danger: '#b91c1c' } })}
      >
        <span>contenu</span>
      </ThemeProvider>
    )

    expect(html.startsWith('<main')).toBe(true)
    expect(html).toContain('--rt-color-danger:#b91c1c')
  })

  test('mode global : les variables passent par une règle :root', () => {
    const html = renderToStaticMarkup(
      <ThemeProvider global tokens={{ color: { background: '#0b1120' } }}>
        <span>contenu</span>
      </ThemeProvider>
    )

    expect(html).toContain('<style data-rt-theme="">')
    expect(html).toContain(':root {')
    expect(html).toContain('--rt-color-background: #0b1120;')
  })
})
