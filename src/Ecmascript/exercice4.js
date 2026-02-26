// Variable globale pour l'auto-incrément des IDs
let lastId = 0;

// Tableau initial
let Tab = [
  { nom: "Laptop",  prix: 1200 },
  { nom: "Souris",  prix: 25 },
  { nom: "Clavier", prix: 50 }
];

// Ajout d'un ID à chaque objet existant
Tab = Tab.map(obj => ({ id: ++lastId, ...obj }));

// Ajouter à la fin avec push
Tab.push({ id: ++lastId, nom: "Écran", prix: 300 });

// Ajouter au début avec unshift
Tab.unshift({ id: ++lastId, nom: "Casque", prix: 80 });

console.log(Tab);
import { Search } from "./fonction.js";

// Chercher l'objet avec id = 2
const found = Search(Tab, 2);
console.log(found); // { id: 2, nom: 'Souris', prix: 25 }