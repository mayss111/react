import { useState } from 'react'
import Events from './pages/Events'
import Favorites from './pages/Favorites'
import EventForm from './pages/EventForm'
import './App.css'

function App() {
  const [page, setPage] = useState('events')
  const [editingId, setEditingId] = useState(null)

  return (
    <>
      {/* Navigation */}
      <nav style={{ display: 'flex', gap: 12, padding: 16, background: '#1a1a2e' }}>
        <button onClick={() => setPage('events')}>📋 Événements</button>
        <button onClick={() => setPage('add')}>➕ Ajouter</button>
        <button onClick={() => setPage('favorites')}>⭐ Favoris</button>
      </nav>

      {/* Pages */}
      {page === 'events' && (
        <Events onEdit={(id) => { setEditingId(id); setPage('edit') }} />
      )}

      {page === 'add' && (
        <EventForm onDone={() => setPage('events')} />
      )}

      {page === 'edit' && (
        <EventForm eventId={editingId} onDone={() => { setEditingId(null); setPage('events') }} />
      )}

      {page === 'favorites' && <Favorites />}
    </>
  )
}

export default App;