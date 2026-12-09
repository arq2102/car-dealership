import { useEffect, useState } from 'react'
import type { Car } from '../types'

type Props = {
  car: Car
  onClose: () => void
}

export default function CarModal({ car, onClose }: Props) {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${car.brand} ${car.model}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <img
          className="modal-image"
          src={car.image}
          alt={`${car.brand} ${car.model}`}
        />
        <div className="modal-body">
          <h2>
            {car.brand} {car.model}
          </h2>
          <p className="modal-price">${car.price.toLocaleString('en-US')}</p>
          <p className="modal-desc">{car.description}</p>
          <dl className="specs">
            <div>
              <dt>Год</dt>
              <dd>{car.year}</dd>
            </div>
            <div>
              <dt>Пробег</dt>
              <dd>{car.mileage.toLocaleString('en-US')} km</dd>
            </div>
            <div>
              <dt>Топливо</dt>
              <dd>{car.fuel}</dd>
            </div>
            <div>
              <dt>Коробка</dt>
              <dd>{car.transmission}</dd>
            </div>
            <div className="specs-wide">
              <dt>Двигатель</dt>
              <dd>{car.engine}</dd>
            </div>
          </dl>
          <button className="cta" onClick={() => setSent(true)} disabled={sent}>
            {sent ? 'Заявка принята (демо)' : 'Оставить заявку'}
          </button>
        </div>
      </div>
    </div>
  )
}
