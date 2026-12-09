import { useCallback, useState } from 'react'
import { cars } from '../data/cars'
import type { Car, SortKey } from '../types'
import Hero from './Hero'
import Section from './Section'
import CarList from './CarList'
import CarFilter from './CarFilter'
import CarControls from './CarControls'
import CarModal from './CarModal'

const sorters: Record<SortKey, ((a: Car, b: Car) => number) | null> = {
  default: null,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'year-desc': (a, b) => b.year - a.year,
  'mileage-asc': (a, b) => a.mileage - b.mileage,
}

const brands = [...new Set(cars.map((car) => car.brand))]
const minPrice = Math.min(...cars.map((car) => car.price))

// Порог для раздела «Дороже 50 млн». Цены в данных указаны в долларах.
const EXPENSIVE_FROM = 50_000_000

export default function HomePage() {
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

        <Section title="Новинки">
          <CarList
            cars={visibleCars.filter((car) => car.isNew)}
            emptyText="Новинок не найдено."
            onSelect={setSelectedCar}
          />
        </Section>

        <Section title="Все машины">
          <CarList
            cars={visibleCars}
            emptyText="Ничего не найдено. Попробуйте изменить запрос."
            onSelect={setSelectedCar}
          />
        </Section>

        <Section title={`Дороже ${EXPENSIVE_FROM / 1_000_000} млн`}>
          <CarList
            cars={visibleCars.filter((car) => car.price > EXPENSIVE_FROM)}
            emptyText="Пока нет таких машин."
            onSelect={setSelectedCar}
          />
        </Section>
      </main>
      {selectedCar && <CarModal key={selectedCar.id} car={selectedCar} onClose={closeModal} />}
    </>
  )
}
