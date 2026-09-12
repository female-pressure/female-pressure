"use client"

import type { MailingListRequest } from "@/interfaces/models/mailingListRequest"

import classnames from "classnames"
import Link from "next/link"
import React, { useState } from "react"
import SubscriptionRequestsTable from "./SubscriptionRequestsTable"
import CompletedSubscriptionsTable from "./CompletedSubscriptionsTable"

import styles from "@/styles/catalog-editor.module.scss"
import pageStyles from "./SubscriptionRequests.module.scss"

interface Props {
  pending: MailingListRequest[]
  completed: MailingListRequest[]
}

// new and completed are two states of one thing, so they share a page. the tab
// markup and styles are the ones the edit catalogs managers use.
const SubscriptionRequests = ({ pending, completed }: Props) => {
  const [activeTab, setActiveTab] = useState<"new" | "completed">("new")

  return (
    <>
      <div
        className={classnames(
          styles.tabToggle,
          activeTab === "new" && pageStyles.tabToggleWithNote
        )}
      >
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "new" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("new")}
        >
          new
        </button>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "completed" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("completed")}
        >
          completed
        </button>
      </div>

      {activeTab === "new" ? (
        <>
          <p>
            list moderators can subscribe members via our{" "}
            <Link
              className="clickLink"
              href="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/mass_subscribe/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/mass_subscribe/"
            >
              mailman 3 admin interface
            </Link>
            . please don&apos;t forget to check the &quot;Pre Verified&quot;
            checkbox there!
          </p>
          <SubscriptionRequestsTable requests={pending} />
        </>
      ) : (
        <CompletedSubscriptionsTable requests={completed} />
      )}
    </>
  )
}

export default SubscriptionRequests
