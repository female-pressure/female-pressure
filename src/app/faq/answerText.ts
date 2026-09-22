import { isValidElement, type ReactNode } from "react"

import type Category from "@/interfaces/models/faq"

/*
 * An answer is jsx, so its words are walked out of the element tree — on the
 * server, in page.tsx, because the elements cannot be read once they reach the
 * client component. What crosses is plain strings.
 *
 * Only text standing between the tags is reachable: what a component prints
 * from its own code or takes as a prop stays unsearchable. PublicEmail is the
 * deliberate case, keeping the clean address out of the html and out of this
 * with it; faqData.tsx says so to whoever writes the next answer.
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
