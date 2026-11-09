import type { AdminRow } from "@/db/models/adminInfoModel"

import styles from "../../MobileCards.module.scss"

export default function AdminCards({ admins }: { admins: AdminRow[] }) {
  return (
    <ul className={styles.list}>
      {admins.map((admin) => (
        <li key={admin.member_id} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.title}>
              {admin.display_name || admin.greeting}
            </h2>
            <span className={styles.date}>{admin.admin_status}</span>
          </div>
          <p className={styles.line}>{admin.greeting}</p>
          {admin.email && (
            <a href={`mailto:${admin.email}`} className="clickLink">
              {admin.email}
            </a>
          )}
          {admin.phone && (
            <a
              href={`tel:${admin.phone.replace(/[^\d+]/g, "")}`}
              className="clickLink"
            >
              {admin.phone}
            </a>
          )}
          {admin.locations.length > 0 && (
            <p className={styles.line}>{admin.locations.join(", ")}</p>
          )}
        </li>
      ))}
    </ul>
  )
}
