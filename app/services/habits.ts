export const useHabitsService = () => {
  const getHabits = () => {
    return $fetch<Habit[]>('/api/habits', {
      method: 'GET',
    })
  }

  const createHabit = (name: string) => {
    return $fetch<Habit>('/api/habits', {
      method: 'POST',
      body: {
        name,
      },
    })
  }

  const deleteHabit = (id: string) => {
    return $fetch(`/api/habits/${id}`, {
      method: 'DELETE',
    })
  }

  const toggleHabitCompletion = async (id: string, date: Date) => {
    const habit = await $fetch<Habit | null>(`/api/habits/${id}/completions`, {
      method: 'PATCH',
      body: {
        date,
      },
    })

    return habit
  }

  return {
    getHabits,
    createHabit,
    deleteHabit,
    toggleHabitCompletion,
  }
}
