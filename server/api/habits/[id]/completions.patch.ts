import { toggleHabitCompletion } from '~~/server/repositories/habits'

type RequestBody = {
  date: Date
}

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)
  const body = await readBody<RequestBody>(event)

  const habit = await toggleHabitCompletion(params.id!, body.date)

  return habit
})
