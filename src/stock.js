export function verifierStock (stock, produitId, quantite) {
  if (!Object.hasOwn(stock, produitId)) {
    throw new Error('Produit inconnu')
  }
  const quantiteCorrecte = Number.isInteger(quantite) && quantite > 0
  if (!quantiteCorrecte) {
    throw new Error('Quantité invalide')
  }
  const enRayon = stock[produitId]
  return quantite <= enRayon
}
