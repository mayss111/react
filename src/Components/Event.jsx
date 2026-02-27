import { Card, Col, Button, Badge } from 'react-bootstrap'
import placeholder from '../assets/placeholder.jpg'
import { Link } from 'react-router-dom'

function Event({ event, onBook, onLike }) {
  const isSoldOut = event.nbTickets === 0

  return (
    <Col md={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        {/* Image */}
        <Card.Img
          variant="top"
          src={placeholder}
          alt={event.name}
          style={{ height: '180px', objectFit: 'cover' }}
        />

        <Card.Body>
          {/* Nom + badge Sold Out */}
          <Card.Title>
            <Link to={`/events/${event.name}`} >
              {event.name}
            </Link>
            {isSoldOut && <Badge bg="danger">Sold Out</Badge>}
          </Card.Title>

          {/* Description */}
          <Card.Text>{event.description}</Card.Text>

          {/* Infos */}
          <p><strong>Prix :</strong> {event.price} €</p>
          <p><strong>Billets disponibles :</strong> {event.nbTickets}</p>
          <p><strong>Participants :</strong> {event.nbParticipants}</p>

          {/* Bouton Book */}
          <Button
            variant="primary"
            onClick={() => onBook(event.id)}
            disabled={isSoldOut}
            className="me-2"
          >
            {isSoldOut ? 'Sold Out' : 'Book an event'}
          </Button>

          {/* Bouton Like/Dislike */}
          <Button
            variant={event.like ? 'danger' : 'outline-danger'}
            onClick={() => onLike(event.id)}
          >
            {event.like ? '❤️ Dislike' : '🤍 Like'}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default Event