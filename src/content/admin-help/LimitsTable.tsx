import { getMaxCatalogEntries } from "@/db/models/maxCatalogModel"
import {
  entryKey,
  entryLabel,
  formatIntervalParts,
  isMaximumEntry,
  sortEntries,
} from "@/app/admin/edit-catalogs/maximums/maxCatalogLabels"

// read when the page opens, in the order of the maximums page
export default async function LimitsTable({
  kind,
}: {
  kind: "maximums" | "intervals"
}) {
  const entries = sortEntries(await getMaxCatalogEntries()).filter(
    (entry) => isMaximumEntry(entry) === (kind === "maximums")
  )
  return (
    <table>
      <tbody>
        {entries.map((entry) => (
          <tr key={entryKey(entry)}>
            <td>{entryLabel(entry)}</td>
            <td>
              {isMaximumEntry(entry)
                ? entry.maximum
                : formatIntervalParts(entry.interval_parts) || entry.interval}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
