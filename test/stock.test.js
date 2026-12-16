import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const reserve = { 'CASQUETTE-07': 3, 'POSTER-12': 0 }

describe('verifierStock', () => {
  it('répond true quand il reste assez d\'articles', () => {
    expect(verifierStock(reserve, 'CASQUETTE-07', 1)).toBe(true)
  })

  it('cas limite : on peut commander tout le stock restant', () => {
    expect(verifierStock(reserve, 'CASQUETTE-07', 3)).toBe(true)
  })

  it('répond false quand la demande dépasse le stock', () => {
    expect(verifierStock(reserve, 'CASQUETTE-07', 4)).toBe(false)
    expect(verifierStock(reserve, 'POSTER-12', 1)).toBe(false)
  })

  it('une référence qui n\'est pas dans le stock lève une erreur', () => {
    expect(() => verifierStock(reserve, 'GOURDE-99', 1)).toThrow('Produit inconnu')
  })

  it('une quantité nulle, négative ou décimale lève une erreur', () => {
    expect(() => verifierStock(reserve, 'CASQUETTE-07', 0)).toThrow('Quantité invalide')
    expect(() => verifierStock(reserve, 'CASQUETTE-07', -1)).toThrow('Quantité invalide')
    expect(() => verifierStock(reserve, 'CASQUETTE-07', 2.5)).toThrow('Quantité invalide')
  })
})
