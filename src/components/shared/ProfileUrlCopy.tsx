import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import classNames from "classnames"

import { buildUrl } from "@/lib/app"
import styles from "../../components/form/Form.module.scss"

import copySymbol from "../../../public/symbols/copySymbol.svg"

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
      <Image
        src={copySymbol}
        alt="copy"
        width={16}
        height={16}
        className={classNames(styles.copyIcon, { [styles.iconCopied]: copied })}
        onClick={handleCopyUrl}
      />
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
