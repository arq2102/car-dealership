type Props = {
  count: number
  brandsCount: number
  minPrice: number
}

export default function Hero({ count, brandsCount, minPrice }: Props) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <p className="hero-eyebrow">Автосалон</p>
        <h1>Найди свою машину</h1>
        <p className="hero-text">
          Проверенные автомобили с пробегом и почти новые. Выбирай, сравнивай и оставляй заявку
          прямо на сайте.
        </p>
        <a className="hero-btn" href="#catalog">
          Смотреть каталог
        </a>
        <ul className="hero-stats">
          <li>
            <strong>{count}</strong>
            <span>авто в наличии</span>
          </li>
          <li>
            <strong>{brandsCount}</strong>
            <span>марок</span>
          </li>
          <li>
            <strong>от ${minPrice.toLocaleString('en-US')}</strong>
            <span>цены на авто</span>
          </li>
        </ul>
      </div>
    </header>
  )
}
