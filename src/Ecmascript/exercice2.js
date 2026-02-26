// Tableau de tableaux de chaînes
const input = [
  ["cat", "dog"],
  ["cat", "bird"],
  ["dog", "fish"],
  ["cat"]
];

// .flat() aplatit le tableau de tableaux en un seul tableau
// .reduce() compte les occurrences de chaque valeur
const countOccurrences = (arr) =>
  arr.flat().reduce((acc, val) => {
    acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {});

console.log(countOccurrences(input));
// Output: { cat: 3, dog: 2, bird: 1, fish: 1 }