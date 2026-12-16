const TAUX_BIENVENUE = 0.1
const REDUCTION_FIXE = 5

export function appliquerCodePromo (montant, code) {
  const montantValide = typeof montant === 'number' && !Number.isNaN(montant) && montant >= 0
  if (!montantValide) {
    throw new Error('Montant invalide')
  }
  switch (code) {
    case 'BIENVENUE10':
      return montant - montant * TAUX_BIENVENUE
    case 'MOINS5':
      return Math.max(montant - REDUCTION_FIXE, 0)
    default:
      throw new Error('Code promo invalide')
  }
}
