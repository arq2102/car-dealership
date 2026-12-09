import { useEffect, useState } from 'react'
import { workHours } from '../data/hours'

type Status = {
  isOpen: boolean
  text: string
}

function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

// В JS воскресенье = 0, а у нас неделя начинается с понедельника
function getDayIndex(date: Date) {
  return (date.getDay() + 6) % 7
}

function getStatus(now: Date): Status {
  const index = getDayIndex(now)
  const minutes = now.getHours() * 60 + now.getMinutes()
  const today = workHours[index]

  if (today.open && today.close) {
    if (minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
      return { isOpen: true, text: `Сейчас открыто · до ${today.close}` }
    }
    if (minutes < toMinutes(today.open)) {
      return { isOpen: false, text: `Сейчас закрыто · откроемся сегодня в ${today.open}` }
    }
  }

  for (let step = 1; step <= 7; step++) {
    const next = workHours[(index + step) % 7]
    if (next.open) {
      const when = step === 1 ? 'завтра' : next.when
      return { isOpen: false, text: `Сейчас закрыто · откроемся ${when} в ${next.open}` }
    }
  }

  return { isOpen: false, text: 'Сейчас закрыто' }
}

export default function HoursPage() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const status = getStatus(now)
  const todayIndex = getDayIndex(now)

  return (
    <main className="container page">
      <h1 className="page-title">Время работы</h1>
      <p className="page-subtitle">Ждём вас в автосалоне. Все дни, кроме воскресенья.</p>

      <p className={status.isOpen ? 'status status-open' : 'status status-closed'}>
        <span className="status-dot" />
        {status.text}
      </p>

      <table className="hours-table">
        <tbody>
          {workHours.map((item, index) => (
            <tr key={item.day} className={index === todayIndex ? 'hours-row today' : 'hours-row'}>
              <th scope="row">
                {item.day}
                {index === todayIndex && <span className="today-label">сегодня</span>}
              </th>
              <td>{item.open && item.close ? `${item.open} – ${item.close}` : 'Выходной'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
