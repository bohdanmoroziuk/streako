import { useHabitsService } from '~/services/habits'

export const useHabitsStore = () => {
  const habitsService = useHabitsService()

  const habits = useState<Habit[]>('habits', () => [])

  const habitsCount = computed(() => {
    return habits.value.length
  })

  const hasHabits = computed(() => {
    return habitsCount.value > 0
  })

  const completedHabitsTodayCount = computed(() => {
    return habits.value
      .filter(habit => habit.completedDates.some(completedDate => isToday(completedDate)))
      .length
  })

  const getHabits = async () => {
    try {
      habits.value = await habitsService.getHabits()
    }
    catch {
      habits.value = []
    }
  }

  const addHabit = async (name: string) => {
    const habit = await habitsService.createHabit(name)

    habits.value = [...habits.value, habit]

    return habit
  }

  const deleteHabit = async (id: string) => {
    await habitsService.deleteHabit(id)

    habits.value = habits.value.filter(habit => habit.id !== id)
  }

  const toggleHabitCompletion = async (id: string, date: Date) => {
    const updatedHabit = await habitsService.toggleHabitCompletion(id, date)

    if (updatedHabit === null) return

    habits.value = habits.value.map(habit => habit.id === id ? updatedHabit : habit)
  }

  return {
    habits,
    habitsCount,
    hasHabits,
    completedHabitsTodayCount,
    getHabits,
    addHabit,
    deleteHabit,
    toggleHabitCompletion,
  }
}
