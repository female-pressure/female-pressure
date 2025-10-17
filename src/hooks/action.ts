import { useActionState } from "react"

export function useResettableActionState<State, Payload>(
  action: (state: Awaited<State>, payload: Payload) => State | Promise<State>,
  initialState: Awaited<State>
): [
  state: Awaited<State>,
  dispatch: (payload: Payload | null) => void,
  isPending: boolean,
  reset: () => void,
] {
  const [state, submit, isPending] = useActionState(
    async (state: Awaited<State>, payload: Payload | null) => {
      if (payload === null) {
        return initialState
      }

      const data = await action(state, payload)
      return data
    },
    initialState
  )

  const reset = () => {
    submit(null)
  }

  return [state, submit, isPending, reset]
}
