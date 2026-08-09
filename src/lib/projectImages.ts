// the two FACTS-family projects (facts 2013 and call for diversity) store a gif
// filename as their `img`, but render the AnimatedEye component instead of loading
// an image file. these filenames are the switch, matched everywhere a project logo
// is shown (public projects page, home widget, admin list + form preview).
export const ANIMATED_EYE_IMAGES = {
  factsDots: "2013-FACTS-dots.gif",
  diversityDots: "2013-FACTS-press_release-dots.gif",
} as const

// the japan tour logo has an unusually tall format; it gets a negative margin-top
// so it lines up at the same width as the other logos (public cards + admin list)
export const JAPAN_LOGO = "2009-japan.svg"
