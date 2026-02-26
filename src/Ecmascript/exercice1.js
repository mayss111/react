// Fonction fléchée qui trouve le mot le plus long
const findLongestWord = ([...words]) => {
  // .map() crée un tableau d'objets { mot, longueur }
  const wordsWithLength = words.map(mot => ({ mot, longueur: mot.length }));

  // .reduce() trouve l'objet avec la plus grande longueur
  const longest = wordsWithLength.reduce((acc, current) =>
    current.longueur > acc.longueur ? current : acc
  );

  return longest;
};

// Test
let tableau = ["bonjour", "chat", "programmation", "js"];
let resultat = findLongestWord(tableau);
console.log(resultat); // { mot: 'programmation', longueur: 13 }