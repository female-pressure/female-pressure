import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"
import type { Role } from "@/interfaces/Role"
import { adminHelpTopicsFor } from "@/lib/adminHelp"
import styles from "./AdminHelp.module.scss"

export default function AdminHelp({ role }: { role: Role | null | undefined }) {
  const topics = adminHelpTopicsFor(role)
  if (topics.length === 0) {
    return null
  }

  return (
    <details className={styles.help}>
      <summary className={styles.summary}>
        <Image
          className={styles.arrow}
          src="/symbols/dropdown-arrow-filled.svg"
          alt=""
          width={6}
          height={12}
        />
        admin help
      </summary>
      <ul className={styles.topics}>
        {topics.map((topic) => (
          <li key={topic.slug}>
            <Link
              className="clickLink"
              href={`/admin/info-area/help/${topic.slug}` as Route}
            >
              {topic.title}
            </Link>
            {topic.description && (
              <span className={styles.description}>{topic.description}</span>
            )}
          </li>
        ))}
      </ul>
    </details>
  )
}
