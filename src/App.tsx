import { useState } from 'react'
import { cars } from './data/cars'
import CarCard from './components/CarCard'
import CarFilter from './components/CarFilter'

export default function App() {
  const [brand, setBrand] = useState<string | null>(null)

  const brands = cars.map((car) => car.brand)
  const visibleCars = brand ? cars.filter((car) => car.brand === brand) : cars

  return (
    <main className="container">
      <h1>Автосалон</h1>
      <CarFilter brands={brands} selected={brand} onSelect={setBrand} />
      <div className="grid">
        {visibleCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  )
}