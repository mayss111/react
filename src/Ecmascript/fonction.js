// Fonction Search exportée : cherche un objet par son id
export const Search = (tableau, id) => {
  return tableau.find(obj => obj.id === id) || null;
};