import { useState, useEffect } from 'react'
import { Row, Container, Alert } from 'react-bootstrap'
import Event from './Event.jsx'
import eventsData from '../events.json'

function Events() {
  const [events, setEvents] = useState(eventsData)
  const [message, setMessage] = useState('')       // message "You have booked"
  const [showWelcome, setShowWelcome] = useState(false) // message bienvenue

  // ─── Cycle de vie ───────────────────────────────────────────
  useEffect(() => {
    // Montage du composant
    console.log('✅ Composant Events monté')

    // Afficher le message de bienvenue après le montage
    setShowWelcome(true)

    // Le message disparaît après 3 secondes
    const timer = setTimeout(() => {
      setShowWelcome(false)
      console.log('👋 Message de bienvenue masqué')
    }, 3000)

    // Nettoyage au démontage
    return () => {
      clearTimeout(timer)
      console.log('❌ Composant Events démonté')
    }
  }, []) // [] = exécuté une seule fois au montage

  useEffect(() => {
    // Exécuté à chaque mise à jour de events
    console.log('🔄 Events mis à jour :', events)
  }, [events])

  // ─── Fonction Book ───────────────────────────────────────────
  const buy = (id) => {
    setEvents(events.map(e => {
      if (e.id === id && e.nbTickets > 0) {
        return {
          ...e,
          nbTickets: e.nbTickets - 1,
          nbParticipants: e.nbParticipants + 1
        }
      }
      return e
    }))

    // Afficher le message pendant 2 secondes
    setMessage('You have booked an event !')
    setTimeout(() => setMessage(''), 2000)
  }

  // ─── Fonction Like ───────────────────────────────────────────
  const toggleLike = (id) => {
    setEvents(events.map(e =>
      e.id === id ? { ...e, like: !e.like } : e
    ))
  }

  // ─── Rendu ───────────────────────────────────────────────────
  return (
    <Container className="mt-4">

      {/* Message de bienvenue (useEffect + 3s) */}
      {showWelcome && (
        <Alert variant="success">
          🎉 Bienvenue sur la plateforme de gestion des événements ESPRIT !
        </Alert>
      )}

      {/* Message de réservation (2s) */}
      {message && (
        <Alert variant="info">{message}</Alert>
      )}

      <h2 className="text-center mb-4">Liste des Événements</h2>

      <Row>
        {events.map(event => (
          <Event
            key={event.id}
            event={event}
            onBook={buy}
            onLike={toggleLike}
          />
        ))}
      </Row>
    </Container>
  )
}

export default Events