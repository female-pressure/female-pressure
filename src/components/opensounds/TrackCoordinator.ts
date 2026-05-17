"use client"

export type Listener = (playingEl: HTMLAudioElement | null) => void

const listeners = new Set<Listener>()
export const addListener = (l: Listener) => {
  listeners.add(l)
}
export const removeListener = (l: Listener) => {
  listeners.delete(l)
}
export const notifyPlaying = (el: HTMLAudioElement | null) =>
  listeners.forEach((l) => l(el))
