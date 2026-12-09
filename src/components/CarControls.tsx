import type { SortKey } from '../types'

type Props = {
  query: string
  sort: SortKey
  onQueryChange: (query: string) => void
  onSortChange: (sort: SortKey) => void
}

export default function CarControls({ query, sort, onQueryChange, onSortChange }: Props) {
  return (
    <div className="controls">
      <input
        className="search"
        type="search"
        placeholder="Поиск по марке или модели"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        aria-label="Поиск по марке или модели"
      />
      <select
        className="sort"
        value={sort}
        onChange={(event) => onSortChange(event.target.value as SortKey)}
        aria-label="Сортировка"
      >
        <option value="default">Без сортировки</option>
        <option value="price-asc">Сначала дешёвые</option>
        <option value="price-desc">Сначала дорогие</option>
        <option value="year-desc">Сначала новые</option>
        <option value="mileage-asc">Меньше пробег</option>
      </select>
    </div>
  )
}
