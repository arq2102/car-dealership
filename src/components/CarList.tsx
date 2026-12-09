import type { Car } from '../types'
import CarCard from './CarCard'

type Props = {
  cars: Car[]
  emptyText: string
  onSelect: (car: Car) => void
}

export default function CarList({ cars, emptyText, onSelect }: Props) {
  if (cars.length === 0) {
    return <p className="empty">{emptyText}</p>
  }

  return (
    <div className="grid">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onSelect={onSelect} />
      ))}
    </div>
  )
}
