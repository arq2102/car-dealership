import { cars } from './data/cars'
import CarCard from './components/CarCard'

export default function App() {
  return (
    <main className="container">
      <h1>Автосалон</h1>
      <div className="grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  )
}