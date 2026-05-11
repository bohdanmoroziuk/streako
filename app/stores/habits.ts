import type { Habit } from '~~/shared/types/habit'

export const useHabitsStore = () => {
  const habits = useState<Habit[]>('habits', () => [])

  const createHabit = (name: string): Habit => {
    return {
      id: generateId(),
      name,
    }
  }

  const addHabit = (name: string) => {
    const habit = createHabit(name)

    habits.value.push(habit)

    return habit
  }

  return {
    habits,
    addHabit,
  }
}
