import { useState } from 'react'

type Task = {
  id: number
  nom: string
  priorite: 'Haute' | 'Moyenne' | 'Basse'
  terminee: boolean
}

type TodoListProps = {
  initialTasks?: { nom: string; priorite: 'Haute' | 'Moyenne' | 'Basse' }[]
}

function TodoList({ initialTasks = [] }: TodoListProps) {
  const [tasks, setTasks] = useState<Task[]>(
    initialTasks.map((t, i) => ({ ...t, id: i + 1, terminee: false }))
  )
  const [newNom, setNewNom] = useState('')
  const [newPriorite, setNewPriorite] = useState<'Haute' | 'Moyenne' | 'Basse'>('Moyenne')
  const [search, setSearch] = useState('')

  const addTask = () => {
    if (newNom.trim() === '') return
    const newTask: Task = {
      id: Date.now(),
      nom: newNom.trim(),
      priorite: newPriorite,
      terminee: false
    }
    setTasks([...tasks, newTask])
    setNewNom('')
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, terminee: !t.terminee } : t))
  }

  const removeTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const filteredTasks = tasks.filter(t =>
    t.nom.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ textAlign: 'center', border: '1px solid #ccc', padding: '2rem', maxWidth: '500px', margin: 'auto' }}>
      <h1>Todo List avec Priorités</h1>
      <h3>Tâches :</h3>

      {filteredTasks.map(task => (
        <div key={task.id} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.5rem',
          margin: '0.3rem 0',
          border: '1px solid #ddd',
          textDecoration: task.terminee ? 'line-through' : 'none',
          backgroundColor: task.terminee ? '#e0ffe0' : 'white'
        }}>
          <span><strong>{task.nom}</strong> - {task.priorite}</span>
          <div>
            <button onClick={() => toggleTask(task.id)}>
              {task.terminee ? 'Non terminé' : 'Terminé'}
            </button>
            <button onClick={() => removeTask(task.id)} style={{ marginLeft: '0.3rem' }}>
              Supprimer
            </button>
          </div>
        </div>
      ))}

      <p><strong>Total des tâches : {tasks.length}</strong></p>
      <p><strong>Tâches terminées : {tasks.filter(t => t.terminee).length}</strong></p>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Rechercher une tâche"
        style={{ display: 'block', margin: '0.5rem auto' }}
      />

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
        <input
          value={newNom}
          onChange={(e) => setNewNom(e.target.value)}
          placeholder="Nom de la tâche"
        />
        <select
          value={newPriorite}
          onChange={(e) => setNewPriorite(e.target.value as 'Haute' | 'Moyenne' | 'Basse')}
        >
          <option value="Haute">Haute</option>
          <option value="Moyenne">Moyenne</option>
          <option value="Basse">Basse</option>
        </select>
        <button onClick={addTask}>Ajouter</button>
      </div>
    </div>
  )
}

export default TodoList