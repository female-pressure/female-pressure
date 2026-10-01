import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"
import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { CommentSaveResult } from "@/components/admin/CommentField"
import { LockRefusalProvider } from "@/hooks/useLockRefusal"

let CommentField: typeof import("@/components/admin/CommentField").default
beforeAll(async () => {
  CommentField = (await import("@/components/admin/CommentField")).default
})

const save = jest.fn<(comment: string) => Promise<CommentSaveResult>>()
const onError = jest.fn<(message: string) => void>()

const renderField = (props: { comment?: string; loadFailed?: boolean } = {}) =>
  render(
    <CommentField
      ariaLabel="comment"
      comment={props.comment ?? ""}
      save={save}
      onError={onError}
      loadFailed={props.loadFailed}
    />
  )

const box = () => screen.getByLabelText("comment")
const user = () =>
  userEvent.setup({ advanceTimers: (ms) => jest.advanceTimersByTime(ms) })

beforeEach(() => {
  jest.useFakeTimers()
  save.mockReset()
  save.mockResolvedValue({ ok: true })
  onError.mockReset()
})

afterEach(() => {
  jest.useRealTimers()
})

describe("CommentField", () => {
  it("saves 600 ms after typing stops, not before", async () => {
    renderField()
    await user().type(box(), "a")
    act(() => jest.advanceTimersByTime(599))
    expect(save).not.toHaveBeenCalled()
    await act(async () => jest.advanceTimersByTime(1))
    expect(save).toHaveBeenCalledWith("a")
  })

  it("saves at once when the box is left", async () => {
    renderField()
    await user().type(box(), "a")
    await act(async () => box().blur())
    expect(save).toHaveBeenCalledWith("a")
  })

  it("does not save an unchanged text", async () => {
    renderField({ comment: "stored" })
    await user().click(box())
    await act(async () => box().blur())
    expect(save).not.toHaveBeenCalled()
  })

  it("shows the length message under the box and saves nothing", async () => {
    renderField()
    // the browser's own maxLength stops typing at 500, so the value is set
    fireEvent.change(box(), { target: { value: "a".repeat(501) } })
    await act(async () => fireEvent.blur(box()))
    expect(
      screen.getByText("the maximum length is 500 characters")
    ).toBeTruthy()
    expect(box().getAttribute("aria-invalid")).toBe("true")
    expect(screen.queryByText("501/500")).toBeNull()
    expect(save).not.toHaveBeenCalled()
  })

  it("marks the box and reports a failed save, typing clears the mark", async () => {
    save.mockResolvedValue({ ok: false, error: "comment could not be saved" })
    renderField()
    await user().type(box(), "a")
    await act(async () => box().blur())
    expect(onError).toHaveBeenCalledWith("comment could not be saved")
    expect(box().getAttribute("aria-invalid")).toBe("true")
    await user().type(box(), "b")
    expect(box().getAttribute("aria-invalid")).toBeNull()
  })

  it("hands a lost lock to the page, not to onError", async () => {
    save.mockResolvedValue({ ok: false, error: "lock lost", lockLost: true })
    const refuseLock = jest.fn<(message: string) => void>()
    render(
      <LockRefusalProvider value={refuseLock}>
        <CommentField
          ariaLabel="comment"
          comment=""
          save={save}
          onError={onError}
        />
      </LockRefusalProvider>
    )
    await user().type(box(), "a")
    await act(async () => box().blur())
    expect(refuseLock).toHaveBeenCalledWith("lock lost")
    expect(onError).not.toHaveBeenCalled()
  })

  it("marks the box when the comment could not be loaded", () => {
    renderField({ loadFailed: true })
    expect(box().getAttribute("aria-invalid")).toBe("true")
  })
})
