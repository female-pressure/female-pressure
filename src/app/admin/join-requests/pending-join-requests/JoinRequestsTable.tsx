"use client"

import React, { useEffect, useMemo, useState } from "react"
import styles from "./JoinRequestsTable.module.scss"
import formStyles from "@/components/form/Form.module.scss"
import Pager from "@/components/search/Pager"

type JoinRequest = {
  member_id: number
  created: string
  first_name: string | null
  last_name: string | null
  email: string | null
  email_verified: string | null
  locked_by: string | null
  special_gender: boolean
  gender_explain: string | null
  join_motive: string | null
  web_link: string | null
}

type SortKey =
  | "created"
  | "first_name"
  | "last_name"
  | "web_link"
  | "special_gender"
  | "email_verified"

type SortDirection = "asc" | "desc"
type PageSize = number | "all"

interface Props {
  requests: JoinRequest[]
}

const formatDate = (value: string) => {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return value
  }
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

const getSortValue = (request: JoinRequest, key: SortKey) => {
  switch (key) {
    case "created":
      return new Date(request.created).getTime()
    case "first_name":
      return request.first_name ?? ""
    case "last_name":
      return request.last_name ?? ""
    case "web_link":
      return request.web_link ?? ""
    case "special_gender":
      return request.special_gender ? 1 : 0
    case "email_verified":
      return request.email_verified ? 1 : 0
    default:
      return ""
  }
}

const preventToggle = (event: React.SyntheticEvent) => {
  event.preventDefault()
}

const DEFAULT_PAGE_SIZE = 10

const JoinRequestsTable = ({ requests }: Props) => {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [sortKey, setSortKey] = useState<SortKey>("created")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)

  const sortedRequests = useMemo(() => {
    const copy = [...requests]
    copy.sort((a, b) => {
      const aValue = getSortValue(a, sortKey)
      const bValue = getSortValue(b, sortKey)

      if (aValue < bValue) {
        return sortDirection === "asc" ? -1 : 1
      }
      if (aValue > bValue) {
        return sortDirection === "asc" ? 1 : -1
      }
      return 0
    })
    return copy
  }, [requests, sortDirection, sortKey])

  const selectedRequest =
    sortedRequests.find((request) => request.member_id === selectedId) ?? null

  const pages = useMemo(
    () =>
      pageSize === "all" ? 0 : Math.ceil(sortedRequests.length / pageSize),
    [pageSize, sortedRequests.length]
  )

  const pagedRequests = useMemo(() => {
    if (pageSize === "all") {
      return sortedRequests
    }
    const start = currentPage * pageSize
    return sortedRequests.slice(start, start + pageSize)
  }, [currentPage, pageSize, sortedRequests])

  useEffect(() => {
    setCurrentPage(0)
  }, [sortDirection, sortKey])

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  const toggleSort = (nextKey: SortKey) => {
    if (nextKey === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(nextKey)
    setSortDirection("asc")
  }

  const handleRowSelect = (memberId: number) => {
    setSelectedId((prev) => (prev === memberId ? null : memberId))
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("created")}
              className={styles.headerButton}
            >
              date created
            </button>
          </div>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("first_name")}
              className={styles.headerButton}
            >
              first name
            </button>
          </div>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("last_name")}
              className={styles.headerButton}
            >
              last name
            </button>
          </div>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("web_link")}
              className={styles.headerButton}
            >
              web link
            </button>
          </div>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("special_gender")}
              className={styles.headerButton}
            >
              gender
            </button>
          </div>
          <div className={styles.tableCell}>
            <button
              type="button"
              onClick={() => toggleSort("email_verified")}
              className={styles.headerButton}
            >
              email verified
            </button>
          </div>
          <div className={styles.tableCell}>
            <span className={styles.headerLabel}>locked by</span>
          </div>
        </div>
        <div className={styles.tableBody}>
          {pagedRequests.length === 0 && (
            <div className={styles.emptyState}>
              no pending applications found
            </div>
          )}
          {pagedRequests.map((request) => {
            const isSelected = request.member_id === selectedId
            return (
              <div key={request.member_id} className={styles.rowGroup}>
                <div
                  className={
                    isSelected ? styles.tableRowSelected : styles.tableRow
                  }
                  onClick={() => handleRowSelect(request.member_id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleRowSelect(request.member_id)
                    }
                  }}
                >
                  <div className={styles.tableCell}>
                    {formatDate(request.created)}
                  </div>
                  <div className={styles.tableCell}>
                    {request.first_name ?? "-"}
                  </div>
                  <div className={styles.tableCell}>
                    {request.last_name ?? "-"}
                  </div>
                  <div className={styles.tableCell}>
                    {request.web_link ? (
                      <a
                        href={request.web_link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {request.web_link}
                      </a>
                    ) : (
                      "-"
                    )}
                  </div>
                  <div className={styles.tableCell}>
                    <div
                      className={`${formStyles.checkBoxWrapper} ${styles.checkboxOverride}`}
                    >
                      <input
                        type="checkbox"
                        checked={request.special_gender}
                        readOnly
                        aria-label="gender yes or no"
                        onClick={preventToggle}
                        onKeyDown={(event) => {
                          if (event.key === " " || event.key === "Enter") {
                            preventToggle(event)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div className={styles.tableCell}>
                    <div
                      className={`${formStyles.checkBoxWrapper} ${styles.checkboxOverride}`}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(request.email_verified)}
                        readOnly
                        aria-label="email verified"
                        onClick={preventToggle}
                        onKeyDown={(event) => {
                          if (event.key === " " || event.key === "Enter") {
                            preventToggle(event)
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div className={styles.tableCell}>
                    {request.locked_by ?? "susanne"}
                  </div>
                </div>
                {isSelected && (
                  <div className={styles.detailPanel}>
                    <div className={styles.detailTopRow}>
                      <div className={styles.detailTopItem}>
                        <span className={styles.detailLabel}>web link</span>
                        {request.web_link ? (
                          <a
                            href={request.web_link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {request.web_link}
                          </a>
                        ) : (
                          <span>-</span>
                        )}
                      </div>
                      <div className={styles.detailTopItem}>
                        <span className={styles.detailLabel}>email</span>
                        <span>{request.email ?? "-"}</span>
                      </div>
                      <div className={styles.detailTopItem}>
                        <span className={styles.detailLabel}>member id</span>
                        <span>{request.member_id}</span>
                      </div>
                    </div>

                    <div className={styles.detailDivider} />

                    <div className={styles.detailActionsGrid}>
                      <div className={styles.detailColumn}>
                        <span className={styles.detailLabel}>join motive</span>
                        <textarea
                          className={styles.detailTextarea}
                          rows={3}
                          defaultValue={request.join_motive ?? ""}
                        />
                        <span className={styles.detailLabel}>
                          gender details
                        </span>
                        <textarea
                          className={styles.detailTextarea}
                          rows={3}
                          defaultValue={request.gender_explain ?? ""}
                        />
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.deferButton}`}
                          disabled
                        >
                          defer
                        </button>
                      </div>
                      <div className={styles.detailColumn}>
                        <span className={styles.detailLabel}>approve</span>
                        <textarea
                          className={`${styles.detailTextarea} ${styles.approveTextarea}`}
                          rows={6}
                          defaultValue={`dear ${request.first_name ?? ""},

thank you very much for your application - and  welcome to our network!

please create your account using the link below:
[create account link]

this link will remain valid for 7 days.

once your account is created, you will be able to complete your profile on the female:pressure website.

all the best,
your f:p admin squad`}
                        />
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.approveButton}`}
                          disabled
                        >
                          approve
                        </button>
                      </div>
                      <div className={styles.detailColumn}>
                        <span className={styles.detailLabel}>deny</span>
                        <textarea
                          className={`${styles.detailTextarea} ${styles.denyTextarea}`}
                          rows={6}
                          defaultValue={`dear ${request.first_name ?? ""},

thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

all the best,
your f:p admin squad`}
                        />
                        <button
                          type="button"
                          className={`${styles.detailActionButton} ${styles.denyButton}`}
                          disabled
                        >
                          deny
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {pages > 1 && (
        <div className={styles.pagination}>
          <Pager
            pages={pages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
          {pageSize !== "all" && (
            <div
              className={styles.showAllPagesBtn}
              onClick={() => {
                setPageSize("all")
                setCurrentPage(0)
              }}
            >
              show all
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default JoinRequestsTable
