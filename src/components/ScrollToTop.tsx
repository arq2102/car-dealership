import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Ничего не рисует: при переходе на другую страницу прокручивает окно наверх
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
