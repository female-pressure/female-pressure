// a full page load; its own module, so tests can replace it
export const goTo = (url: string) => {
  window.location.href = url
}

export const reload = () => {
  window.location.reload()
}
