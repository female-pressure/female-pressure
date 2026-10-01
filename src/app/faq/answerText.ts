import { isValidElement, type ReactNode } from "react"

import type Category from "@/interfaces/models/faq"

/*
 * Answers are jsx, so their words are walked out of the element tree on the
 * server; the elements can't be read once they reach the client component.
 * Only text between the tags is found: what a component prints itself or takes
 * as a prop stays unsearchable (deliberately so for PublicEmail).
 */
const answerText = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(answerText).join(" ")
  }
  if (isValidElement(node)) {
    return answerText((node.props as { children?: ReactNode }).children)
  }
  return ""
}

// the question text, not its position: a filtered list renumbers, and an index
// key would carry an open answer over to whichever question took that slot
export const answerKey = (catTitle: string, question: string) =>
  `${catTitle}-${question}`

export const buildAnswerIndex = (
  categories: Category[]
): Record<string, string> =>
  Object.fromEntries(
    categories.flatMap((category) =>
      category.items.map((item) => [
        answerKey(category.catTitle, item.question),
        answerText(item.answer),
      ])
    )
  )
