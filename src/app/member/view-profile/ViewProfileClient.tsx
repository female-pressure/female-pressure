"use client"

import React, { useState, useEffect } from "react"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import ProfileData from "@/components/p/ProfileData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Spinner from "@/components/shared/Spinner"
import type { MemberProfileData } from "@/interfaces/models/members"
import { restoreMemberEmails, type WireMemberProfileData } from "./emailWire"
import styles from "./ViewProfile.module.scss"
import Link from "next/link"

type AccessMode = "private" | "members" | "public"

interface Props {
  slug: string
  initialData: WireMemberProfileData
}

export default function ViewProfileClient({ slug, initialData }: Props) {
  const [profileData, setProfileData] = useState<MemberProfileData>(() =>
    restoreMemberEmails(initialData)
  )
  const [accessMode, setAccessMode] = useState<AccessMode>("members")
  const [loading, setLoading] = useState(false)
  const [showSpinner, setShowSpinner] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setErrorMessage(null) // reset on each fetch
      try {
        const res = await fetch(
          `/api/profile-preview?slug=${slug}&access=${accessMode}`,
          { cache: "no-store" }
        )
        if (!res.ok) {
          setErrorMessage(`failed to fetch profile. (${res.status})`)
          return
        }
        const data = await res.json()
        setProfileData(data)
      } catch {
        setErrorMessage("something went wrong. please try again later.")
      } finally {
        setLoading(false)
      }
    }

    if (accessMode !== "members") {
      fetchData()
    } else {
      setProfileData(restoreMemberEmails(initialData))
    }
  }, [accessMode, slug, initialData])

  // Spinner delay logic
  useEffect(() => {
    let delayTimeout: ReturnType<typeof setTimeout>

    if (loading) {
      delayTimeout = setTimeout(() => setShowSpinner(true), 700)
    } else {
      setShowSpinner(false)
    }

    return () => clearTimeout(delayTimeout)
  }, [loading])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>view your profile</h1>
      <div className={styles.intro}>
        use the tabs below to see how{" "}
        <Link
          href={`/p/${slug}`}
          className={`clickLink`}
          title={`femalepressure.net/p/${slug}`}
        >
          your profile
        </Link>{" "}
        appears to you and admins [private], other members [members], and public
        visitors [public].
      </div>
      <div className={styles.tabWrapper}>
        <PrivacySelector value={accessMode} onChange={setAccessMode} />
      </div>

      <div className={styles.profileWrapper}>
        {showSpinner ? (
          <div className={styles.spinnerContainer}>
            <Spinner />
          </div>
        ) : errorMessage ? (
          <div className={styles.errorMessage}>{errorMessage}</div>
        ) : (
          <ProfileData member={profileData} compact />
        )}
      </div>
    </>
  )
}
