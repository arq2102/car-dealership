import type { Car } from '../types'

type Props = {
  car: Car
  onSelect: (car: Car) => void
}

export default function CarCard({ car, onSelect }: Props) {
  const badges: string[] = []
  if (car.year >= 2022) badges.push('Новинка')
  if (car.fuel === 'Электро') badges.push('Электро')

  return (
    <article
      className="card"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(car)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(car)
        }
      }}
    >
      <div className="card-media">
        <img
          className="card-image"
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          loading="lazy"
        />
        <div className="badges">
          {badges.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
      </div>
      <div className="card-body">
        <h2>
          {car.brand} {car.model}
        </h2>
        <p className="card-meta">
          {car.year} · {car.mileage.toLocaleString('en-US')} km · {car.fuel}
        </p>
        <p className="card-price">${car.price.toLocaleString('en-US')}</p>
      </div>
    </article>
  )
}
