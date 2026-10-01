import { type RefObject, useCallback } from "react"

import { prefersReducedMotion } from "@/lib/motion"

// to the middle: at the top, the fixed header and flash would hide the field.
// never focused, which would open the keyboard on a phone
const scrollTo = (element: HTMLElement) =>
  element.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "center",
  })

/**
 * Scrolls a form to one of its fields, found by the data-field attribute on the
 * field's wrapper. The key is the one the form's errors use.
 */
export function useScrollToField(formRef: RefObject<HTMLElement | null>) {
  const fieldElement = useCallback(
    (key: string) =>
      formRef.current?.querySelector<HTMLElement>(`[data-field="${key}"]`) ??
      null,
    [formRef]
  )

  const scrollToField = useCallback(
    (key: string) => {
      const element = fieldElement(key)
      if (element) {
        scrollTo(element)
      }
    },
    [fieldElement]
  )

  // the first field on the page, not the first key: errors are not in form
  // order. keys without a field (a form-level message) are skipped
  const scrollToFirstField = useCallback(
    (keys: string[]) => {
      const [first] = keys
        .map(fieldElement)
        .filter((element): element is HTMLElement => element !== null)
        .sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1
        )
      if (first) {
        scrollTo(first)
      }
    },
    [fieldElement]
  )

  return { scrollToField, scrollToFirstField }
}
