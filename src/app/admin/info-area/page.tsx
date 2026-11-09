import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import styles from "./InfoArea.module.scss"
import {
  getAdminInfoMetrics,
  type TrendPoint,
  type TopTaxonomyMetric,
} from "@/db/models/adminInfoModel"
import {
  linkCheckSummary,
  staticLinkSummary,
} from "@/db/models/linkChecksModel"
import {
  memberLinkCheckSummary,
  memberLinkRepairSummary,
} from "@/db/models/memberLinkCheckModel"
import TrendChart, { type ChartColorVar } from "./TrendChart"
import OverviewTrendChart from "./OverviewTrendChart"
import AdminHelp from "./AdminHelp"
import { connection } from "next/server"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import Link from "next/link"
import type { Route } from "next"

export const metadata: Metadata = GenerateMetaData({
  title: "admin info area",
  description: "metrics, information, and statistics",
})

export default async function AdminInfoAreaPage() {
  await connection()
  const session = await auth()
  const canSeeAdminMembers = hasAdminLevel(
    session?.user?.role,
    ADMIN_SECTION_MIN_LEVEL["admin-members"]
  )
  const [
    infoMetrics,
    staticLinks,
    linkCheck,
    memberLinkCheck,
    memberLinkRepair,
  ] = await Promise.all([
    getAdminInfoMetrics(),
    staticLinkSummary(),
    linkCheckSummary(),
    memberLinkCheckSummary(),
    memberLinkRepairSummary(),
  ])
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
  const monthFullLabels = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ]
  const dayLabels = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
  const dayFullLabels = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ]

  const now = new Date()
  const currentIsoDayIndex = (now.getDay() + 6) % 7

  type TrendChartPoint = TrendPoint & { fullLabel: string }

  const toMonthly = (counts: number[]): TrendChartPoint[] =>
    counts.map((count, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - index, 1)
      return {
        label: monthLabels[date.getMonth()],
        fullLabel: `${monthFullLabels[date.getMonth()]} ${date.getFullYear()}`,
        count,
      }
    })

  const toWeekly = (counts: number[]): TrendChartPoint[] =>
    counts.map((count, index) => {
      const dayIndex = (currentIsoDayIndex - index + 7) % 7
      return {
        label: dayLabels[dayIndex],
        fullLabel: dayFullLabels[dayIndex],
        count,
      }
    })

  const joinRequestsMonthlyChartData = toMonthly(
    infoMetrics.joinRequestsByMonth
  )
  const joinRequestsWeeklyChartData = toWeekly(infoMetrics.joinRequestsByDay)
  const deletedMonthlyChartData = toMonthly(infoMetrics.deletedProfilesByMonth)
  const deletedWeeklyChartData = toWeekly(infoMetrics.deletedProfilesByDay)

  const metrics: {
    title: string
    value: string | TopTaxonomyMetric[]
    // a line under the value, for a number that means little without its date
    note?: string
    halfWidth?: boolean
    chartData?: TrendPoint[]
    chartVariant?: "bar" | "line"
    chartColorVar?: ChartColorVar
    link?: string
    desktopOnly?: boolean
    // the linked page isn't made for phones
    noLinkOnMobile?: boolean
  }[] = [
    {
      title: "pending join requests",
      value: `${infoMetrics.pendingJoinRequests}`,
      link: "/admin/join-requests/pending-join-requests",
    },
    {
      title: "pending accounts",
      value: `${infoMetrics.approvedMembersWithoutAccount}`,
      link: "/admin/join-requests/pending-accounts",
    },
    {
      title: "mailing list requests",
      value: `${infoMetrics.pendingMailingListRequests}`,
      link: "/admin/member-updates/subscription-requests",
      noLinkOnMobile: true,
    },
    {
      title: "members",
      value: `${infoMetrics.totalMembers}`,
      link: canSeeAdminMembers ? "/admin/admin-members" : undefined,
      noLinkOnMobile: true,
    },
    {
      title: "static links to check",
      value: `${staticLinks.toCheck}`,
      note: staticLinks.rundate
        ? `${staticLinks.broken} to fix`
        : "no scan yet",
      link: "/admin/info-area/static-links",
    },
    {
      title: "links to check",
      value: `${linkCheck.toCheck}`,
      note: linkCheck.rundate ? `${linkCheck.broken} broken` : "no scan yet",
      link: "/admin/info-area/link-check",
    },
    {
      title: "member links to check",
      value: `${memberLinkCheck.toCheck}`,
      note: memberLinkCheck.rundate
        ? `${memberLinkCheck.broken} broken`
        : "no scan yet",
      link: "/admin/info-area/member-link-check",
    },
    {
      title: "member profiles to fix",
      value: `${memberLinkRepair.members}`,
      note: memberLinkRepair.rundate
        ? `${memberLinkRepair.links} link${memberLinkRepair.links === 1 ? "" : "s"}`
        : "no scan yet",
      link: "/admin/info-area/member-link-repair",
    },
    {
      title: "number of admins",
      value: `${infoMetrics.totalAdmins}`,
      link: "/admin/info-area/admins",
    },
    {
      title: "deceased members",
      value: `${infoMetrics.deceasedMembers}`,
      link: "/admin/info-area/deceased-members",
      noLinkOnMobile: true,
    },
    { title: "number of countries", value: `${infoMetrics.countries}` },
    { title: "number of cities", value: `${infoMetrics.cities}` },
    {
      title: "top 3 work fields",
      desktopOnly: true,
      value: infoMetrics.topWorkFields,
    },
    {
      title: "top 3 music genres",
      desktopOnly: true,
      value: infoMetrics.topMusicGenres,
    },
    {
      title: "countries with the most members",
      desktopOnly: true,
      value: infoMetrics.countriesWithMostMembers,
    },
    {
      title: "cities with the most members",
      desktopOnly: true,
      value: infoMetrics.citiesWithMostMembers,
    },
    {
      title: "number of join requests in the past 12 months",
      value: `${joinRequestsMonthlyChartData.reduce((sum, item) => sum + item.count, 0)}`,
      halfWidth: true,
      desktopOnly: true,
      chartData: joinRequestsMonthlyChartData,
      chartVariant: "bar",
      chartColorVar: "--admin-chart-join-requests",
    },
    {
      title: "number of join requests in the past week",
      value: `${joinRequestsWeeklyChartData.reduce((sum, item) => sum + item.count, 0)}`,
      halfWidth: true,
      desktopOnly: true,
      chartData: joinRequestsWeeklyChartData,
      chartVariant: "line",
      chartColorVar: "--admin-chart-join-requests",
    },
    {
      title: "number of deleted profiles in the past 12 months",
      value: `${deletedMonthlyChartData.reduce((sum, item) => sum + item.count, 0)}`,
      halfWidth: true,
      desktopOnly: true,
      chartData: deletedMonthlyChartData,
      chartVariant: "bar",
      chartColorVar: "--admin-chart-deleted-profiles",
    },
    {
      title: "number of deleted profiles in the past week",
      value: `${deletedWeeklyChartData.reduce((sum, item) => sum + item.count, 0)}`,
      halfWidth: true,
      desktopOnly: true,
      chartData: deletedWeeklyChartData,
      chartVariant: "line",
      chartColorVar: "--admin-chart-deleted-profiles",
    },
  ]

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin info area</h1>
      <AdminHelp role={session?.user?.role} />
      <section className={styles.grid}>
        {metrics.map((metric) => {
          const card = (
            <article
              className={`${styles.card} ${metric.halfWidth ? styles.halfWidth : ""} ${metric.chartData ? styles.noHoverCard : ""} ${metric.desktopOnly ? styles.desktopOnly : ""}`}
            >
              <h2 className={styles.title}>{metric.title}</h2>
              <div className={styles.separator} />
              {Array.isArray(metric.value) ? (
                <div className={styles.value}>
                  {metric.value.map((item) => (
                    <span className={styles.valueRow} key={item.name}>
                      {item.name}
                      {item.country && (
                        <span className={styles.valueDetail}>
                          {" "}
                          - {item.country}
                        </span>
                      )}{" "}
                      <span className={styles.valueCount}>
                        [{item.memberCount}]
                      </span>
                    </span>
                  ))}
                </div>
              ) : (
                <p className={styles.value}>{metric.value}</p>
              )}
              {metric.note && <p className={styles.note}>{metric.note}</p>}
              {metric.chartData ? (
                <TrendChart
                  data={metric.chartData}
                  variant={metric.chartVariant ?? "bar"}
                  colorVar={
                    metric.chartColorVar ?? "--admin-chart-join-requests"
                  }
                />
              ) : null}
            </article>
          )

          if (!metric.link) {
            return <React.Fragment key={metric.title}>{card}</React.Fragment>
          }

          // the article inside gives the link no name of its own
          const label = [
            `${metric.title}: ${Array.isArray(metric.value) ? "" : metric.value}`,
            metric.note,
          ]
            .filter(Boolean)
            .join(", ")
          const link = (
            <Link
              href={metric.link as Route}
              aria-label={label}
              className={`${styles.cardLink} ${metric.noLinkOnMobile ? styles.desktopOnly : ""}`}
            >
              {card}
            </Link>
          )

          return metric.noLinkOnMobile ? (
            <React.Fragment key={metric.title}>
              {link}
              <div className={styles.mobileOnly}>{card}</div>
            </React.Fragment>
          ) : (
            <React.Fragment key={metric.title}>{link}</React.Fragment>
          )
        })}
      </section>

      <section className={`${styles.trendChartSection} ${styles.desktopOnly}`}>
        <h2 className={styles.title}>
          new profiles vs deleted profiles over time
        </h2>
        <div className={styles.separator} />
        <OverviewTrendChart data={infoMetrics.trendSeries} />
      </section>
    </>
  )
}
