import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('BIENVENUE10 retire 10 % : 120 € deviennent 108 €', () => {
    expect(appliquerCodePromo(120, 'BIENVENUE10')).toBe(108)
  })

  it('MOINS5 retire 5 € : 42 € deviennent 37 €', () => {
    expect(appliquerCodePromo(42, 'MOINS5')).toBe(37)
  })

  it('MOINS5 sur un panier de 3,50 € donne 0 € et pas un montant négatif', () => {
    expect(appliquerCodePromo(3.5, 'MOINS5')).toBe(0)
  })

  it('un code inconnu est refusé', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('un montant négatif est refusé', () => {
    expect(() => appliquerCodePromo(-12, 'MOINS5')).toThrow('Montant invalide')
  })

  it('une valeur qui n\'est pas un nombre est refusée', () => {
    expect(() => appliquerCodePromo('vingt', 'BIENVENUE10')).toThrow('Montant invalide')
  })
})
