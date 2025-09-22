import { pressReviewItems } from "@/db/models/pressReviewModel"
import PressReviewClient from "./PressReviewClient"

const PressReviewData = async () => {
  const items = await pressReviewItems()
  if (items.length === 0) {
    return <div>no press review items found.</div>
  }

  return <PressReviewClient items={items} />
}

export { PressReviewData }
