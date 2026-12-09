import { useCallback, useState } from 'react'
import { cars } from './data/cars'
import type { Car, SortKey } from './types'
import Hero from './components/Hero'
import CarCard from './components/CarCard'
import CarFilter from './components/CarFilter'
import CarControls from './components/CarControls'
import CarModal from './components/CarModal'

const sorters: Record<SortKey, ((a: Car, b: Car) => number) | null> = {
  default: null,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'year-desc': (a, b) => b.year - a.year,
  'mileage-asc': (a, b) => a.mileage - b.mileage,
}

const brands = [...new Set(cars.map((car) => car.brand))]
const minPrice = Math.min(...cars.map((car) => car.price))

export default function App() {
  const [brand, setBrand] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('default')
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)

  const closeModal = useCallback(() => setSelectedCar(null), [])

  const normalizedQuery = query.trim().toLowerCase()
  const filteredCars = cars.filter(
    (car) =>
      (brand === null || car.brand === brand) &&
      `${car.brand} ${car.model}`.toLowerCase().includes(normalizedQuery),
  )
  const sorter = sorters[sort]
  const visibleCars = sorter ? [...filteredCars].sort(sorter) : filteredCars

  return (
    <>
      <Hero count={cars.length} brandsCount={brands.length} minPrice={minPrice} />
      <main className="container" id="catalog">
        <CarFilter brands={brands} selected={brand} onSelect={setBrand} />
        <CarControls
          query={query}
          sort={sort}
          onQueryChange={setQuery}
          onSortChange={setSort}
        />
        {visibleCars.length === 0 ? (
          <p className="empty">Ничего не найдено. Попробуйте изменить запрос.</p>
        ) : (
          <div className="grid">
            {visibleCars.map((car) => (
              <CarCard key={car.id} car={car} onSelect={setSelectedCar} />
            ))}
          </div>
        )}
      </main>
      {selectedCar && <CarModal key={selectedCar.id} car={selectedCar} onClose={closeModal} />}
    </>
  )
}
