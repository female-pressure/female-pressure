import { isValidElement, type ReactNode } from "react"

import type Category from "@/interfaces/models/faq"

/*
 * An answer is jsx, so its words have to be walked out of the element tree.
 * This runs on the server, in page.tsx: once the categories cross to the
 * client component the elements are no longer introspectable there, so the
 * text is extracted here and handed over as plain strings.
 *
 * Only text standing between the tags is reachable. Words a component prints
 * from its own code, or takes as a prop rather than as children, are not part
 * of props.children and stay unsearchable - PublicEmail is the deliberate
 * case, it keeps the clean address out of the served html and out of this
 * with it. The note at the top of faqData.tsx says so to whoever writes the
 * next answer.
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
