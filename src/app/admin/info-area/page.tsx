import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import styles from "./InfoArea.module.scss"
import {
  getAdminInfoMetrics,
  type JoinRequestsPoint,
  type TopTaxonomyMetric,
} from "@/db/models/adminInfoModel"
import JoinRequestsChart from "./JoinRequestsChart"

export const metadata: Metadata = GenerateMetaData({
  title: "admin info area",
  description: "metrics, information, and statistics",
})

export default async function AdminInfoAreaPage() {
  const infoMetrics = await getAdminInfoMetrics()
  const mockMonthlyChartData: JoinRequestsPoint[] = [
    { label: "1", count: 11 },
    { label: "2", count: 9 },
    { label: "3", count: 14 },
    { label: "4", count: 10 },
    { label: "5", count: 18 },
    { label: "6", count: 16 },
    { label: "7", count: 20 },
    { label: "8", count: 17 },
    { label: "9", count: 21 },
    { label: "10", count: 19 },
    { label: "11", count: 24 },
    { label: "12", count: 22 },
  ]
  const mockWeeklyChartData: JoinRequestsPoint[] = [
    { label: "1", count: 2 },
    { label: "2", count: 1 },
    { label: "3", count: 4 },
    { label: "4", count: 3 },
    { label: "5", count: 5 },
    { label: "6", count: 2 },
    { label: "7", count: 6 },
  ]
  const metrics: {
    title: string
    value: string | TopTaxonomyMetric[]
    halfWidth?: boolean
    chartData?: JoinRequestsPoint[]
    chartVariant?: "bar" | "line"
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
    {
      title: "number of join requests in the past 12 months",
      value: `${mockMonthlyChartData.reduce(
        (sum, item) => sum + item.count,
        0
      )}`,
      halfWidth: true,
      chartData: mockMonthlyChartData,
      chartVariant: "bar",
    },
    {
      title: "number of join requests in the past week",
      value: `${mockWeeklyChartData.reduce(
        (sum, item) => sum + item.count,
        0
      )}`,
      halfWidth: true,
      chartData: mockWeeklyChartData,
      chartVariant: "line",
    },
  ]

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin info area</h1>
      <section className={styles.grid}>
        {metrics.map((metric) => (
          <article
            className={`${styles.card} ${metric.halfWidth ? styles.halfWidth : ""}`}
            key={metric.title}
          >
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
            {metric.chartData ? (
              <JoinRequestsChart
                data={metric.chartData}
                variant={metric.chartVariant ?? "bar"}
              />
            ) : null}
          </article>
        ))}
      </section>
    </>
  )
}
