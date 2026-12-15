import { describe, expect, test } from 'bun:test'

import { cn } from '../cn'

describe('cn', () => {
  test('assemble chaînes, tableaux et objets conditionnels', () => {
    expect(cn('a', ['b', ['c']], { d: true, e: false }, null, undefined)).toBe(
      'a b c d'
    )
  })

  test('ignore les valeurs vides', () => {
    expect(cn('', false, null, undefined, {})).toBe('')
  })

  test('accepte les nombres', () => {
    expect(cn(1, 'px')).toBe('1 px')
  })
})
