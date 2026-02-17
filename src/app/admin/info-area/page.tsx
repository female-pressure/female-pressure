import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import styles from "./InfoArea.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "admin info area",
  description: "metrics, information, and statistics",
})

const metrics = [
  { title: "pending join requests", value: "0" },
  { title: "pending mailing list requests", value: "0" },
  { title: "approved members without account", value: "0" },
  { title: "total number of members", value: "0" },
  { title: "number of approval admins", value: "0" },
  { title: "number of admin admins", value: "0" },
  { title: "number of superadmins", value: "0" },
  { title: "total number of admins", value: "0" },
  { title: "number of continents", value: "0" },
  { title: "number of countries", value: "0" },
  { title: "number of cities", value: "0" },
  { title: "number of deceased members", value: "0" },
  { title: "top 3 work fields", value: "N/A" },
  { title: "top 3 music genres", value: "N/A" },
  { title: "countries with the most members", value: "N/A" },
  { title: "cities with the most members", value: "N/A" },
]

export default function AdminInfoAreaPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin info area</h1>
      <section className={styles.grid}>
        {metrics.map((metric) => (
          <article className={styles.card} key={metric.title}>
            <h2 className={styles.title}>{metric.title}</h2>
            <div className={styles.separator} />
            <p className={styles.value}>{metric.value}</p>
          </article>
        ))}
      </section>
    </>
  )
}
