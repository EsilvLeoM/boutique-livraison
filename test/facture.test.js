import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

const panierReference = [
  { prix: 20, quantite: 2 },
  { prix: 15, quantite: 1 }
]

describe('calculerFacture', () => {
  it('sans option : livraison offerte', () => {
    expect(calculerFacture(panierReference)).toEqual({ sousTotal: 55, apresRemise: 55, frais: 0, total: 55 })
  })

  it('avec MOINS5 : la remise garde la livraison gratuite', () => {
    expect(calculerFacture(panierReference, { code: 'MOINS5' })).toEqual({ sousTotal: 55, apresRemise: 50, frais: 0, total: 50 })
  })

  it('avec BIENVENUE10 : le panier passe sous 50 €, la livraison devient payante', () => {
    expect(calculerFacture(panierReference, { code: 'BIENVENUE10' })).toEqual({ sousTotal: 55, apresRemise: 49.5, frais: 4.9, total: 54.4 })
  })

  it('en express : 9,90 € de livraison', () => {
    expect(calculerFacture(panierReference, { express: true })).toEqual({ sousTotal: 55, apresRemise: 55, frais: 9.9, total: 64.9 })
  })

  it('panier vide : seuls les frais standard sont facturés', () => {
    expect(calculerFacture([])).toEqual({ sousTotal: 0, apresRemise: 0, frais: 4.9, total: 4.9 })
  })
})
