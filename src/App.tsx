import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './components/HomePage'
import HoursPage from './components/HoursPage'
import NotFound from './components/NotFound'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hours" element={<HoursPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
