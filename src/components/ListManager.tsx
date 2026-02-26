import { useState } from 'react'

type ListManagerProps = {
  initialItems?: string[]
  placeholder?: string
}

function ListManager({ initialItems = [], placeholder = 'Entrez un nouvel élément' }: ListManagerProps) {
  const [items, setItems] = useState<string[]>(initialItems)
  const [input, setInput] = useState('')

  const addItem = () => {
    if (input.trim() === '') return
    setItems([...items, input.trim()])
    setInput('')
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div style={{ textAlign: 'center', border: '1px solid #ccc', padding: '2rem' }}>
      <h1>Liste :</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)} style={{ marginLeft: '0.5rem' }}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
      />
      <button onClick={addItem}>Ajouter</button>
    </div>
  )
}

export default ListManager