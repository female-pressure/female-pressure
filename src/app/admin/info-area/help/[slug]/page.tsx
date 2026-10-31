import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { MDXContent } from "mdx/types"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { requireAdminLevel } from "@/lib/auth-server"
import { findAdminHelpTopic } from "@/lib/adminHelp"
import styles from "./help.module.scss"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = findAdminHelpTopic((await params).slug)
  return GenerateMetaData({
    title: topic ? `admin help: ${topic.title}` : "admin help",
    description: topic?.description,
  })
}

export default async function AdminHelpPage({ params }: Props) {
  const topic = findAdminHelpTopic((await params).slug)
  if (!topic) {
    notFound()
  }
  await requireAdminLevel(topic.minLevel)

  const { default: Content }: { default: MDXContent } = await import(
    `@/content/admin-help/${topic.slug}.mdx`
  )

  return (
    <>
      <ScrollToTopOnMount />
      <h1>{topic.title}</h1>
      <article className={styles.help}>
        <Content />
      </article>
    </>
  )
}
