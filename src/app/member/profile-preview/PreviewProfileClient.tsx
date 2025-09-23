"use client"

import React, { useState, useEffect } from "react"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import ProfileData from "@/app/components/p/ProfileData"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import InfoBubble from "@/app/components/member/InfoBubble"
import type { MemberProfileData } from "@/interfaces/models/members"
import styles from "./PreviewProfile.module.scss"
import copySymbol from "../../../../public/symbols/copySymbol.svg"
import Image from "next/image"
import { buildUrl } from "@/lib/app"
import Link from "next/link"

type AccessMode = "private" | "members" | "public"

interface Props {
  slug: string
  initialData: MemberProfileData
}

export default function PreviewProfileClient({ slug, initialData }: Props) {
  const [profileData, setProfileData] = useState<MemberProfileData>(initialData)
  const [accessMode, setAccessMode] = useState<AccessMode>("members")

  const handleCopy = () => {
    const url = buildUrl(`p/${slug}`)
    navigator.clipboard.writeText(url)
  }

  useEffect(() => {
    if (accessMode === "members") {
      setProfileData(initialData)
      return
    }
    const fetchData = async () => {
      const res = await fetch(
        `/api/profile-preview?slug=${slug}&access=${accessMode}`
      )
      if (!res.ok) {
        // Optional: handle fetch error here
        return
      }
      const data = await res.json()
      setProfileData(data)
    }
    fetchData()
  }, [accessMode, slug, initialData])

  return (
    <>
      <ScrollToTopOnMount />
      <div className={styles.urlCopyWrapper}>
        <Image
          src={copySymbol}
          alt="copy"
          width={16}
          height={16}
          className={styles.copyIcon}
          onClick={handleCopy}
        />
        <Link
          href={`/p/${slug}`}
          className={`${styles.urlLink} clickLink`}
          title={`femalepressure.net/p/${slug}`}
        >
          femalepressure.net/p/{slug}
        </Link>
      </div>
      <div className={styles.tabWrapper}>
        <PrivacySelector value={accessMode} onChange={setAccessMode} />
        <div className={styles.bubbleWrapper}>
          <InfoBubble>
            choose to preview your profile as seen by the admins and yourself
            [private], other members [members], or public visitors [public].
          </InfoBubble>
        </div>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <ProfileData member={profileData} compact />
      </div>
    </>
  )
}
