import type { Habit } from '~~/shared/types/habit'

export const useHabitsStore = () => {
  const habits = useState<Habit[]>('habits', () => [])

  const habitsCount = computed(() => {
    return habits.value.length
  })

  const completedHabitsTodayCount = computed(() => {
    return habits.value
      .filter(habit => habit.completedDates.some(completedDate => isToday(completedDate)))
      .length
  })

  const createHabit = (name: string): Habit => {
    return {
      id: generateId(),
      name,
      completedDates: [],
    }
  }

  const addHabit = (name: string) => {
    const habit = createHabit(name)

    habits.value = [...habits.value, habit]

    return habit
  }

  const deleteHabit = (id: string) => {
    habits.value = habits.value.filter(habit => habit.id !== id)
  }

  const toggleHabitCompletion = (id: string, date: Date) => {
    const habit = habits.value.find(habit => habit.id === id)

    if (habit === undefined) return

    const completedDateIndex = habit.completedDates.findIndex(completedDate => isSameDay(completedDate, date))

    habits.value = habits.value.map((habit) => {
      if (habit.id !== id) return habit

      return {
        ...habit,
        completedDates: completedDateIndex > -1
          ? habit.completedDates.filter((_, index) => index !== completedDateIndex)
          : [...habit.completedDates, date],
      }
    })
  }

  return {
    habits,
    habitsCount,
    completedHabitsTodayCount,
    addHabit,
    deleteHabit,
    toggleHabitCompletion,
  }
}
