import { deleteHabit } from '~~/server/repositories/habits'

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)

  await deleteHabit(params.id!)
})
