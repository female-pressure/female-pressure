import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import styles from "./InfoArea.module.scss"
import {
  getAdminInfoMetrics,
  type TopTaxonomyMetric,
} from "@/db/models/adminInfoModel"

export const metadata: Metadata = GenerateMetaData({
  title: "admin info area",
  description: "metrics, information, and statistics",
})

export default async function AdminInfoAreaPage() {
  const infoMetrics = await getAdminInfoMetrics()
  const metrics: {
    title: string
    value: string | TopTaxonomyMetric[]
  }[] = [
    {
      title: "pending join requests",
      value: `${infoMetrics.pendingJoinRequests}`,
    },
    {
      title: "pending mailing list requests",
      value: `${infoMetrics.pendingMailingListRequests}`,
    },
    {
      title: "approved members without account",
      value: `${infoMetrics.approvedMembersWithoutAccount}`,
    },
    { title: "total number of members", value: `${infoMetrics.totalMembers}` },
    {
      title: "number of approval admins",
      value: `${infoMetrics.approvalAdmins}`,
    },
    { title: "number of admin admins", value: `${infoMetrics.adminAdmins}` },
    { title: "number of superadmins", value: `${infoMetrics.superadmins}` },
    { title: "total number of admins", value: `${infoMetrics.totalAdmins}` },
    { title: "number of continents", value: `${infoMetrics.continents}` },
    { title: "number of countries", value: `${infoMetrics.countries}` },
    { title: "number of cities", value: `${infoMetrics.cities}` },
    {
      title: "number of deceased members",
      value: `${infoMetrics.deceasedMembers}`,
    },
    {
      title: "top 3 work fields",
      value: infoMetrics.topWorkFields,
    },
    {
      title: "top 3 music genres",
      value: infoMetrics.topMusicGenres,
    },
    {
      title: "countries with the most members",
      value: infoMetrics.countriesWithMostMembers,
    },
    {
      title: "cities with the most members",
      value: infoMetrics.citiesWithMostMembers,
    },
  ]

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin info area</h1>
      <section className={styles.grid}>
        {metrics.map((metric) => (
          <article className={styles.card} key={metric.title}>
            <h2 className={styles.title}>{metric.title}</h2>
            <div className={styles.separator} />
            {Array.isArray(metric.value) ? (
              <div className={styles.value}>
                {metric.value.map((item) => (
                  <span className={styles.valueRow} key={item.name}>
                    {item.name}{" "}
                    <span className={styles.valueCount}>
                      [{item.memberCount}]
                    </span>
                  </span>
                ))}
              </div>
            ) : (
              <p className={styles.value}>{metric.value}</p>
            )}
          </article>
        ))}
      </section>
    </>
  )
}
