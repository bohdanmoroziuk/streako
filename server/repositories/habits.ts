import type { Habit } from '~~/shared/types/habit'
import { createHabit, addHabitCompletionDate, removeHabitCompletionDate } from '~~/server/entities/habit'

const storage = useStorage<Habit>('habits')

export const getHabits = async () => {
  const keys = await storage.getKeys()
  const items = await Promise.all(keys.map(key => storage.getItem(key)))
  const habits = items.filter(item => item !== null)

  return habits
}

export const getHabit = async (id: string) => {
  const habit = await storage.getItem(id)

  return habit
}

export const addHabit = async (name: string) => {
  const habit = createHabit(name)

  await storage.setItem(habit.id, habit)

  return habit
}

export const deleteHabit = async (id: string) => {
  await storage.removeItem(id)
}

export const updateHabit = async (habit: Habit) => {
  await storage.setItem(habit.id, habit)
}

export const toggleHabitCompletion = async (id: string, date: Date) => {
  const habit = await getHabit(id)

  if (habit === null) return null

  const isCompleted = habit.completedDates.some(completedDate => isSameDay(completedDate, date))

  const updatedHabit = isCompleted
    ? removeHabitCompletionDate(habit, date)
    : addHabitCompletionDate(habit, date)

  await updateHabit(updatedHabit)

  return updatedHabit
}
