// visible, focusable items in page order; closed groups are inert
export const visibleItems = (container: Element | null, selector: string) =>
  container
    ? [...container.querySelectorAll<HTMLElement>(selector)].filter(
        (el) => !el.closest("[inert]") && el.offsetParent !== null
      )
    : []

// focus the next / previous item; false at either end
export const moveFocus = (
  items: HTMLElement[],
  current: Element,
  step: 1 | -1
) => {
  const next = items[items.indexOf(current as HTMLElement) + step]
  next?.focus()
  return !!next
}
