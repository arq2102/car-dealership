export type Fuel = 'Бензин' | 'Электро'

export type Car = {
  id: number
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  image: string
  fuel: Fuel
  engine: string
  transmission: string
  description: string
}

export type SortKey = 'default' | 'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc'
