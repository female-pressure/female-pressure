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
  const monthLabels = [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec",
  ]
  const dayLabels = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
  const currentMonthIndex = new Date().getMonth()
  const currentIsoDayIndex = (new Date().getDay() + 6) % 7
  const monthlyMockCounts = [22, 24, 19, 21, 17, 20, 16, 18, 10, 14, 9, 11]
  const weeklyMockCounts = [6, 2, 5, 3, 4, 1, 2]

  const mockMonthlyChartData: JoinRequestsPoint[] = [
    ...monthlyMockCounts.map((count, index) => ({
      label: monthLabels[(currentMonthIndex - index + 12) % 12],
      count,
    })),
  ]
  const mockWeeklyChartData: JoinRequestsPoint[] = [
    ...weeklyMockCounts.map((count, index) => ({
      label: dayLabels[(currentIsoDayIndex - index + 7) % 7],
      count,
    })),
  ]
  const metrics: {
    title: string
    value: string | TopTaxonomyMetric[]
    halfWidth?: boolean
    chartData?: JoinRequestsPoint[]
    chartVariant?: "bar" | "line"
    link?: string
  }[] = [
    {
      title: "pending join requests",
      value: `${infoMetrics.pendingJoinRequests}`,
      link: "/admin/join-requests/pending-join-requests",
    },
    {
      title: "pending mailing list requests",
      value: `${infoMetrics.pendingMailingListRequests}`,
      link: "/admin/member-updates/subscription-requests",
    },
    {
      title: "approved members without account",
      value: `${infoMetrics.approvedMembersWithoutAccount}`,
      link: "/admin/join-requests/pending-accounts",
    },
    { title: "total number of members", value: `${infoMetrics.totalMembers}` },
    {
      title: "number of approval admins",
      value: `${infoMetrics.approvalAdmins}`,
      link: "/admin/info-area/admins?role=approval",
    },
    {
      title: "number of admin admins",
      value: `${infoMetrics.adminAdmins}`,
      link: "/admin/info-area/admins?role=admin",
    },
    {
      title: "number of superadmins",
      value: `${infoMetrics.superadmins}`,
      link: "/admin/info-area/admins?role=superadmin",
    },
    {
      title: "total number of admins",
      value: `${infoMetrics.totalAdmins}`,
      link: "/admin/info-area/admins",
    },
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
        {metrics.map((metric) => {
          const card = (
            <article
              className={`${styles.card} ${metric.halfWidth ? styles.halfWidth : ""} ${metric.chartData ? styles.noHoverCard : ""}`}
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
          )

          return metric.link ? (
            <a
              href={metric.link}
              key={metric.title}
              className={styles.cardLink}
            >
              {card}
            </a>
          ) : (
            <React.Fragment key={metric.title}>{card}</React.Fragment>
          )
        })}
      </section>
    </>
  )
}
