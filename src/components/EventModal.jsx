import './EventModal.css'

const EventModal = ({ event, onClose }) => {
  if (!event) return null

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <p className="modal-tag">{event.category}</p>
        <h2>{event.title}</h2>
        <p className="modal-date">
          {event.date} · {event.time}
        </p>
        <p className="modal-location">{event.location}</p>
        <p className="modal-speaker">Speaker: {event.speaker}</p>
        <p className="modal-body">{event.description}</p>
      </div>
    </div>
  )
}

export default EventModal

