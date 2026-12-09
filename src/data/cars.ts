import type { Car } from '../types'

export const cars: Car[] = [
  { id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 24500, mileage: 38000, image: '/cars/toyota-camry.jpg' },
  { id: 2, brand: 'BMW', model: 'X5', year: 2020, price: 48900, mileage: 52000, image: '/cars/bmw-x5.jpg' },
  { id: 3, brand: 'Tesla', model: 'Model 3', year: 2022, price: 39900, mileage: 21000, image: '/cars/tesla-model-3.jpg' },
  { id: 4, brand: 'Ford', model: 'Mustang', year: 2019, price: 35000, mileage: 44000, image: '/cars/ford-mustang.jpg' },
  { id: 5, brand: 'Honda', model: 'Civic', year: 2023, price: 22700, mileage: 9000, image: '/cars/honda-civic.jpg' },
]