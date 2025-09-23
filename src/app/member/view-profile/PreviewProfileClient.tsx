"use client"

import React, { useState, useEffect } from "react"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import ProfileData from "@/app/components/p/ProfileData"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import type { MemberProfileData } from "@/interfaces/models/members"
import styles from "./ViewProfile.module.scss"
import Link from "next/link"

type AccessMode = "private" | "members" | "public"

interface Props {
  slug: string
  initialData: MemberProfileData
}

export default function PreviewProfileClient({ slug, initialData }: Props) {
  const [profileData, setProfileData] = useState<MemberProfileData>(initialData)
  const [accessMode, setAccessMode] = useState<AccessMode>("members")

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
      <h1>view your profile</h1>
      <div className={styles["intro"]}>
        use the tabs below to see how{" "}
        <Link
          href={`/p/${slug}`}
          className={`clickLink`}
          title={`femalepressure.net/p/${slug}`}
        >
          your profile
        </Link>{" "}
        appears to you and admins [private], other members, and public visitors.
      </div>
      <div className={styles.tabWrapper}>
        <PrivacySelector value={accessMode} onChange={setAccessMode} />
      </div>
      <div className={styles.profileWrapper}>
        <ProfileData member={profileData} compact />
      </div>
    </>
  )
}
