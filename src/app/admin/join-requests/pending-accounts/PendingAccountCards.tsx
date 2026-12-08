import type { PendingAccount } from "@/interfaces/models/memberApplication"

import LocalDateTime from "@/components/shared/LocalDateTime"

import styles from "../../MobileCards.module.scss"

const fullName = ({ first_name, last_name }: PendingAccount) =>
  [first_name, last_name].filter(Boolean).join(" ") || "-"

export default function PendingAccountCards({
  accounts,
}: {
  accounts: PendingAccount[]
}) {
  if (accounts.length === 0) {
    return <p className={styles.empty}>nothing pending</p>
  }

  const newestFirst = [...accounts].sort(
    (a, b) => new Date(b.approved).getTime() - new Date(a.approved).getTime()
  )

  return (
    <ul className={styles.list}>
      {newestFirst.map((account) => (
        <li key={account.member_id} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.title}>
              {account.artist_name || fullName(account)}
            </h2>
            <span className={styles.date}>
              created <LocalDateTime date={account.created} />
            </span>
          </div>
          {account.artist_name && (
            <p className={styles.line}>{fullName(account)}</p>
          )}
          <p className={styles.line}>
            approved <LocalDateTime date={account.approved} />
            {account.approved_by ? ` by ${account.approved_by}` : ""}
          </p>
          <p className={styles.line}>
            <LocalDateTime
              date={account.account_until}
              label="account link valid until"
              pastLabel="account link expired"
            />
          </p>
          {account.comment && (
            <p className={styles.line}>admin comment: {account.comment}</p>
          )}
        </li>
      ))}
    </ul>
  )
}
