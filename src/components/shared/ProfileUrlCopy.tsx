import type { Route } from "next"
import { useState } from "react"
import Link from "next/link"
import { buildUrl } from "@/lib/app"
import CopyIcon from "@/components/shared/CopyIcon"

import styles from "../../components/form/Form.module.scss"

interface Props {
  slug: string
  // admin_only members have no public profile; their url is the admin-facing one
  isAdminOnly?: boolean
}

const ProfileUrlCopy = ({ slug, isAdminOnly = false }: Props) => {
  const [copied, setCopied] = useState(false)
  const path = isAdminOnly ? `admin/p/${slug}` : `p/${slug}`

  const handleCopyUrl = () => {
    const url = buildUrl(path)
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 200)
  }

  return (
    <div className={styles.profileUrlWrapper}>
      <CopyIcon copied={copied} onClick={handleCopyUrl} />
      <Link
        href={`/${path}` as Route}
        className="clickLink"
        title={`femalepressure.net/${path}`}
      >
        femalepressure.net/{path}
      </Link>
    </div>
  )
}

export default ProfileUrlCopy
