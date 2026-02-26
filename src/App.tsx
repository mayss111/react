import Counter from './components/Counter'
import ListManager from './components/ListManager'
import ColorBox from './components/ColorBox'
import GradeManager from './components/GradeManager'
import TodoList from './components/TodoList'
import './App.css'

function App() {


  return (
    <div>
      <Counter initialCount={10} step={5} />
      <ListManager initialItems={['React', 'Angular', 'VueJs']} placeholder="Entrez un nouveau élément" />
      <ColorBox initialColor="#ff5733" colorOptions={['#ff5733', '#33ff57', '#3357ff', '#f0e130']} />
      <GradeManager initialNotes={[12, 15, 8]} />
      <TodoList initialTasks={[
  { nom: 'Finir le projet React', priorite: 'Haute' },
  { nom: 'Préparer le repas', priorite: 'Moyenne' },
  { nom: 'Aller courir', priorite: 'Basse' }
]} />
    </div>
  )
}

export default App
