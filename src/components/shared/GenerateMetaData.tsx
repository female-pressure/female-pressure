import type { Metadata } from "next"

export default function GenerateMetaData(data: Metadata): Metadata {
  return {
    ...data,
    keywords: data?.keywords || undefined,
    openGraph: {
      title: data?.title || undefined,
    },
    twitter: {
      title: data?.title || undefined,
    },
  }
}
