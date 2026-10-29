import { describe, expect, it, jest } from "@jest/globals"
import { act, renderHook, waitFor } from "@testing-library/react"
import { startTransition } from "react"
import { useResettableActionState } from "@/hooks/action"

type State = { value: string }

describe("useResettableActionState", () => {
  it("starts with the given initial state and is not pending", () => {
    const action = jest.fn(
      async (_state: State, payload: string): Promise<State> => ({
        value: payload,
      })
    )
    const { result } = renderHook(() =>
      useResettableActionState(action, { value: "initial" })
    )
    const [state, , isPending] = result.current
    expect(state).toEqual({ value: "initial" })
    expect(isPending).toBe(false)
  })

  it("runs the action on dispatch and updates state with its result", async () => {
    const action = jest.fn(
      async (_state: State, payload: string): Promise<State> => ({
        value: payload,
      })
    )
    const { result } = renderHook(() =>
      useResettableActionState(action, { value: "initial" })
    )

    await act(async () => {
      startTransition(() => {
        const [, dispatch] = result.current
        dispatch("updated")
      })
    })

    await waitFor(() => {
      const [state] = result.current
      expect(state).toEqual({ value: "updated" })
    })
    expect(action).toHaveBeenCalledWith({ value: "initial" }, "updated")
    const [, , isPending] = result.current
    expect(isPending).toBe(false)
  })

  it("reset dispatches null and restores the initial state", async () => {
    const action = jest.fn(
      async (_state: State, payload: string): Promise<State> => ({
        value: payload,
      })
    )
    const initialState = { value: "initial" }
    const { result } = renderHook(() =>
      useResettableActionState(action, initialState)
    )

    await act(async () => {
      startTransition(() => {
        const [, dispatch] = result.current
        dispatch("changed")
      })
    })
    await waitFor(() => {
      const [state] = result.current
      expect(state).toEqual({ value: "changed" })
    })

    await act(async () => {
      startTransition(() => {
        const [, , , reset] = result.current
        reset()
      })
    })
    await waitFor(() => {
      const [state] = result.current
      expect(state).toEqual(initialState)
    })
    // reset does not invoke the wrapped action
    expect(action).toHaveBeenCalledTimes(1)
  })
})
