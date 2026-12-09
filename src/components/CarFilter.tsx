type Props = {
  brands: string[]
  selected: string | null
  onSelect: (brand: string | null) => void
}

export default function CarFilter({ brands, selected, onSelect }: Props) {
  return (
    <div className="filter">
      <button
        className={selected === null ? 'filter-btn active' : 'filter-btn'}
        onClick={() => onSelect(null)}
      >
        Все
      </button>
      {brands.map((brand) => (
        <button
          key={brand}
          className={selected === brand ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onSelect(brand)}
        >
          {brand}
        </button>
      ))}
    </div>
  )
}