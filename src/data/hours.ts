import type { WorkDay } from '../types'

// Порядок: с понедельника по воскресенье
export const workHours: WorkDay[] = [
  { day: 'Понедельник', when: 'в понедельник', open: '09:00', close: '19:00' },
  { day: 'Вторник', when: 'во вторник', open: '09:00', close: '19:00' },
  { day: 'Среда', when: 'в среду', open: '09:00', close: '19:00' },
  { day: 'Четверг', when: 'в четверг', open: '09:00', close: '19:00' },
  { day: 'Пятница', when: 'в пятницу', open: '09:00', close: '19:00' },
  { day: 'Суббота', when: 'в субботу', open: '10:00', close: '17:00' },
  { day: 'Воскресенье', when: 'в воскресенье', open: null, close: null },
]
