import type { Habit } from '~~/shared/types/habit'

export const useHabitsStore = () => {
  const habits = useState<Habit[]>('habits', () => [])

  return {
    habits,
  }
}
