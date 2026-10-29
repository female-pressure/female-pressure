import { describe, expect, it, jest } from "@jest/globals"
import { act, renderHook, waitFor } from "@testing-library/react"
import { useRowDelete } from "@/hooks/useRowDelete"

type Row = { id: string; name: string }

function makeResponse(ok: boolean, body: object = {}): Response {
  return {
    ok,
    json: () => Promise.resolve(body),
  } as unknown as Response
}

describe("useRowDelete", () => {
  it("starts with no pending delete", () => {
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request: () => Promise.resolve(makeResponse(true)),
        onDeleted: jest.fn(),
        onError: jest.fn(),
        errorMessage: "failed to delete",
      })
    )
    expect(result.current.itemToDelete).toBeNull()
    expect(result.current.deletingKey).toBeNull()
  })

  it("requestDelete sets the pending item", () => {
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request: () => Promise.resolve(makeResponse(true)),
        onDeleted: jest.fn(),
        onError: jest.fn(),
        errorMessage: "failed to delete",
      })
    )
    const row = { id: "1", name: "alice" }
    act(() => result.current.requestDelete(row))
    expect(result.current.itemToDelete).toEqual(row)
  })

  it("cancelDelete clears the pending item", () => {
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request: () => Promise.resolve(makeResponse(true)),
        onDeleted: jest.fn(),
        onError: jest.fn(),
        errorMessage: "failed to delete",
      })
    )
    const row = { id: "1", name: "alice" }
    act(() => result.current.requestDelete(row))
    act(() => result.current.cancelDelete())
    expect(result.current.itemToDelete).toBeNull()
  })

  it("confirmDelete calls onDeleted and clears state on success", async () => {
    const onDeleted = jest.fn()
    const onError = jest.fn()
    const request = jest.fn<(row: Row) => Promise<Response>>(() =>
      Promise.resolve(makeResponse(true))
    )
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted,
        onError,
        errorMessage: "failed to delete",
      })
    )
    const row = { id: "1", name: "alice" }
    act(() => result.current.requestDelete(row))

    await act(async () => {
      await result.current.confirmDelete()
    })

    expect(request).toHaveBeenCalledWith(row)
    expect(onDeleted).toHaveBeenCalledWith(row)
    expect(onError).not.toHaveBeenCalled()
    expect(result.current.itemToDelete).toBeNull()
    expect(result.current.deletingKey).toBeNull()
  })

  // a failure closes the confirm dialog and hands the message to onError, so
  // the caller decides where it is shown
  it("confirmDelete reports the response body's error and closes the dialog", async () => {
    const onDeleted = jest.fn()
    const onError = jest.fn()
    const request = jest.fn(() =>
      Promise.resolve(makeResponse(false, { error: "row is protected" }))
    )
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted,
        onError,
        errorMessage: "failed to delete",
      })
    )
    const row = { id: "1", name: "alice" }
    act(() => result.current.requestDelete(row))

    await act(async () => {
      await result.current.confirmDelete()
    })

    expect(onDeleted).not.toHaveBeenCalled()
    expect(onError).toHaveBeenCalledWith("row is protected")
    expect(result.current.itemToDelete).toBeNull()
    expect(result.current.deletingKey).toBeNull()
  })

  it("confirmDelete falls back to the default error message when the response omits one", async () => {
    const onError = jest.fn()
    const request = jest.fn(() => Promise.resolve(makeResponse(false, {})))
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted: jest.fn(),
        onError,
        errorMessage: "failed to delete",
      })
    )
    act(() => result.current.requestDelete({ id: "1", name: "alice" }))

    await act(async () => {
      await result.current.confirmDelete()
    })

    expect(onError).toHaveBeenCalledWith("failed to delete")
  })

  it("confirmDelete reports a thrown error's message", async () => {
    const onError = jest.fn()
    const request = jest.fn(() => Promise.reject(new Error("network down")))
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted: jest.fn(),
        onError,
        errorMessage: "failed to delete",
      })
    )
    act(() => result.current.requestDelete({ id: "1", name: "alice" }))

    await act(async () => {
      await result.current.confirmDelete()
    })

    expect(onError).toHaveBeenCalledWith("network down")
    expect(result.current.deletingKey).toBeNull()
  })

  it("confirmDelete is a no-op when nothing is pending", async () => {
    const request = jest.fn<(row: Row) => Promise<Response>>(() =>
      Promise.resolve(makeResponse(true))
    )
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted: jest.fn(),
        onError: jest.fn(),
        errorMessage: "failed to delete",
      })
    )

    await act(async () => {
      await result.current.confirmDelete()
    })

    expect(request).not.toHaveBeenCalled()
  })

  it("sets deletingKey while the delete request is in flight", async () => {
    let resolveRequest!: (response: Response) => void
    const request = jest.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveRequest = resolve
        })
    )
    const { result } = renderHook(() =>
      useRowDelete<Row>({
        keyOf: (row) => row.id,
        request,
        onDeleted: jest.fn(),
        onError: jest.fn(),
        errorMessage: "failed to delete",
      })
    )
    const row = { id: "42", name: "bob" }
    act(() => result.current.requestDelete(row))

    let pending: Promise<void>
    act(() => {
      pending = result.current.confirmDelete()
    })

    await waitFor(() => expect(result.current.deletingKey).toBe("42"))

    await act(async () => {
      resolveRequest(makeResponse(true))
      await pending
    })

    expect(result.current.deletingKey).toBeNull()
  })
})
