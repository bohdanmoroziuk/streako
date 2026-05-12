import { getHabits } from '~~/server/repositories/habits'

export default defineEventHandler(async () => {
  const habits = await getHabits()

  return habits
})
