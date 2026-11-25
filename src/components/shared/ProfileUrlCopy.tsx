import type { Route } from "next"
import Link from "next/link"
import { buildUrl } from "@/lib/app"
import CopyIcon from "@/components/shared/CopyIcon"

import styles from "@/components/form/Form.module.scss"

interface Props {
  slug: string
  // admin_only members have no public profile; their url is the admin-facing one
  isAdminOnly?: boolean
}

const ProfileUrlCopy = ({ slug, isAdminOnly = false }: Props) => {
  const path = isAdminOnly ? `admin/p/${slug}` : `p/${slug}`

  return (
    <div className={styles.profileUrlWrapper}>
      <CopyIcon text={buildUrl(path)} alt="copy profile url" />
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
