export type Fuel = 'Бензин' | 'Электро'

export type Car = {
  id: number
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  image: string
  isNew: boolean
  fuel: Fuel
  engine: string
  transmission: string
  description?: string
}

export type SortKey = 'default' | 'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc'

export type WorkDay = {
  day: string
  // «в понедельник», «во вторник» ... нужно для фразы «откроемся в ...»
  when: string
  open: string | null
  close: string | null
}
