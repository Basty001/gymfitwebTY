import { useState } from 'react'

interface Props {
  trainerName: string;
  onSendMessage: (message: string) => void;
  onClose: () => void;
}

export const ContactForm = ({ trainerName, onSendMessage, onClose }: Props) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="contact-modal">
      <div className="contact-content">
        <div className="contact-header">
          <h3>Contactar a {trainerName}</h3>
          <div className="contact-header-actions">
            <button className="btn-back" onClick={onClose}>
              ← Volver a Entrenadores
            </button>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="message">Tu mensaje:</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              rows={4}
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-send">
              Enviar Mensaje
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
