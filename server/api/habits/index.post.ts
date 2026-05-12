import { addHabit } from '~~/server/repositories/habits'

type RequestBody = {
  name: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<RequestBody>(event)
  const habit = await addHabit(body.name)

  return habit
})
