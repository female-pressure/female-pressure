import { useState } from "react"
import Link from "next/link"
import { buildUrl } from "@/lib/app"
import CopyIcon from "@/components/shared/CopyIcon"

import styles from "../../components/form/Form.module.scss"

interface Props {
  slug: string
}

const ProfileUrlCopy = ({ slug }: Props) => {
  const [copied, setCopied] = useState(false)

  const handleCopyUrl = () => {
    const url = buildUrl(`p/${slug}`)
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 200)
  }

  return (
    <div className={styles.profileUrlWrapper}>
      <CopyIcon copied={copied} onClick={handleCopyUrl} />
      <Link
        href={`/p/${slug}`}
        className="clickLink"
        title={`femalepressure.net/p/${slug}`}
      >
        femalepressure.net/p/{slug}
      </Link>
    </div>
  )
}

export default ProfileUrlCopy
