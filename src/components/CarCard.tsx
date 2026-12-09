import type { Car } from '../types'

type Props = {
  car: Car
}

export default function CarCard({ car }: Props) {
  return (
    <article className="card">
      <img
        className="card-image"
        src={car.image}
        alt={`${car.brand} ${car.model}`}
        loading="lazy"
      />
      <div className="card-body">
        <h2>
          {car.brand} {car.model}
        </h2>
        <p className="card-meta">
          {car.year} · {car.mileage.toLocaleString('en-US')} km
        </p>
        <p className="card-price">${car.price.toLocaleString('en-US')}</p>
      </div>
    </article>
  )
}