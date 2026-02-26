const students = [
  { name: "Alice", note: 45 },
  { name: "Bob",   note: 60 },
  { name: "Carol", note: 30 },
  { name: "David", note: 75 },
  { name: "Eve",   note: 48 }
];

const total = students
  // 1. .map() : ajoute 15 points aux notes < 50
  .map(s => s.note < 50 ? { ...s, note: s.note + 15 } : s)
  // 2. .filter() : garde uniquement les notes > 50
  .filter(s => s.note > 50)
  // 3. .reduce() : additionne toutes les notes restantes
  .reduce((sum, s) => sum + s.note, 0);

console.log(total); // Somme des notes après bonus et filtre