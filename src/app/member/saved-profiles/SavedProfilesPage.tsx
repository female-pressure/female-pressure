"use client"

import { useState } from "react"
import SavedProfiles from "../../components/member/SavedProfiles"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import Pager from "@/app/components/search/Pager"
import styles from "@/app/components/member/SavedProfiles.module.scss"
import { useIsMobile } from "@/hooks/useIsMobile"
import type { Member } from "@/interfaces/models/search"

const PROFILES_PER_PAGE = 10

interface Props {
  profiles: Member[]
}

const SavedProfilesPage = ({ profiles }: Props) => {
  const [currentPage, setCurrentPage] = useState(0)
  const isMobile = useIsMobile()

  const currentProfiles = isMobile
    ? profiles // show all on mobile
    : profiles.slice(
        currentPage * PROFILES_PER_PAGE,
        currentPage * PROFILES_PER_PAGE + PROFILES_PER_PAGE
      )

  return (
    <>
      <ScrollToTopOnMount />
      <h1>{profiles.length} saved profiles</h1>
      {profiles.length === 0 && (
        <p className="zeroProfilesMessage">
          start to add member profiles to this page by clicking the heart icon
          on any profile you like.
        </p>
      )}
      <SavedProfiles profiles={currentProfiles} />
      {!isMobile && profiles.length > PROFILES_PER_PAGE && (
        <div className={styles.pagerWrapper}>
          <Pager
            currentPage={currentPage}
            pages={Math.ceil(profiles.length / PROFILES_PER_PAGE)}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}
    </>
  )
}

export default SavedProfilesPage
