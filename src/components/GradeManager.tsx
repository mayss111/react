import { useState } from 'react'

type GradeManagerProps = {
  initialNotes?: number[]
}

function GradeManager({ initialNotes = [] }: GradeManagerProps) {
  const [notes, setNotes] = useState<number[]>(initialNotes)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const addNote = () => {
    const val = parseFloat(input)
    if (isNaN(val) || val < 0 || val > 20) {
      setError('La note doit être entre 0 et 20')
      return
    }
    setNotes([...notes, val])
    setInput('')
    setError('')
  }

  const removeNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index))
  }

  const moyenne = notes.length > 0
    ? (notes.reduce((sum, n) => sum + n, 0) / notes.length).toFixed(2)
    : 'N/A'

  return (
    <div style={{ textAlign: 'center', border: '1px solid #ccc', padding: '2rem' }}>
      <h1>Gestionnaire de Notes</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map((note, index) => (
          <li key={index}>
            {note}/20
            <button onClick={() => removeNote(index)} style={{ marginLeft: '0.5rem' }}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
      <p>Moyenne : <strong>{moyenne}</strong></p>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Note (0-20)"
      />
      <button onClick={addNote}>Ajouter</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}

export default GradeManager