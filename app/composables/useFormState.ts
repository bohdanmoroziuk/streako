export const useFormState = <T extends object>(initialState: T) => {
  const state = reactive({ ...initialState })

  const resetState = () => {
    Object.assign(state, initialState)
  }

  return {
    state,
    resetState,
  }
}
