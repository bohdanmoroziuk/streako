import type { Habit } from '~~/shared/types/habit'

export const createHabit = (name: string): Habit => {
  return {
    id: crypto.randomUUID(),
    name,
    completedDates: [],
    createdAt: new Date().toISOString(),
  }
}

export const addHabitCompletionDate = (habit: Habit, date: Date): Habit => {
  return {
    ...habit,
    completedDates: [...habit.completedDates, date],
  }
}

export const removeHabitCompletionDate = (habit: Habit, date: Date): Habit => {
  return {
    ...habit,
    completedDates: habit.completedDates.filter(completedDate => !isSameDay(completedDate, date)),
  }
}
