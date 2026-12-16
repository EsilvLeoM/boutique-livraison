import { calculerTotal } from './panier.js'
import { appliquerCodePromo } from './promo.js'
import { calculerFrais } from './livraison.js'

function auCentime (valeur) {
  return Math.round(valeur * 100) / 100
}

export function calculerFacture (articles, options = {}) {
  const { code, express = false } = options
  const brut = auCentime(calculerTotal(articles))
  const remise = code ? auCentime(appliquerCodePromo(brut, code)) : brut
  const port = calculerFrais(remise, express)
  return {
    sousTotal: brut,
    apresRemise: remise,
    frais: port,
    total: auCentime(remise + port)
  }
}
