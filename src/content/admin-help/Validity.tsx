import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

interface Props {
  table: string
  type: string
}

// read when the page opens, so the help shows what is set now
export default async function Validity({ table, type }: Props) {
  return formatDuration(await getMaxCatalogInterval(table, type))
}
