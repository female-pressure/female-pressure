"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import type Podcast from "@/interfaces/models/podcast"
import EditPodcastForm from "./EditPodcastForm"
import styles from "./page.module.scss"

type Props = {
  podcasts: Podcast[]
}

const podcastKey = (podcast: Podcast) =>
  `${podcast.number}-${podcast.is_special}`

const EditPodcastManager = ({ podcasts }: Props) => {
  const router = useRouter()
  const editorRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState(podcasts)
  const [podcastToEdit, setPodcastToEdit] = useState<Podcast | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  useEffect(() => {
    setItems(podcasts)
  }, [podcasts])

  const handleEdit = (podcast: Podcast) => {
    setDeleteError(null)
    setPodcastToEdit(podcast)
    requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  const handleDelete = async (podcast: Podcast) => {
    const title =
      podcast.special_title ??
      `f:p podcast episode ${podcast.number} _ ${podcast.recording_artist ?? ""}`
    if (!window.confirm(`delete ${title}?`)) {
      return
    }

    const key = podcastKey(podcast)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch(
        `/api/admin/podcast/${podcast.number}/${podcast.is_special}`,
        { method: "DELETE" }
      )
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? "failed to delete podcast")
        return
      }

      setItems((current) => current.filter((item) => podcastKey(item) !== key))
      if (podcastToEdit && podcastKey(podcastToEdit) === key) {
        setPodcastToEdit(null)
      }
      router.refresh()
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "failed to delete podcast"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  return (
    <>
      <div ref={editorRef}>
        <EditPodcastForm
          podcastToEdit={podcastToEdit}
          onCancelEdit={() => setPodcastToEdit(null)}
          onSaved={() => setPodcastToEdit(null)}
        />
      </div>

      <section className={styles.podcastSection}>
        <h2>podcasts</h2>
        <div className={styles.podcastTable}>
          {items.map((podcast) => {
            const key = podcastKey(podcast)
            const isEditing =
              !!podcastToEdit && podcastKey(podcastToEdit) === key
            return (
              <div
                key={key}
                className={`${styles.podcastRow} ${
                  isEditing ? styles.podcastRowEditing : ""
                }`}
              >
                <span className={styles.podcastNumber}>#{podcast.number}</span>
                <span className={styles.podcastTitle}>
                  {podcast.special_title ??
                    `f:p podcast episode ${podcast.number} _ ${podcast.recording_artist ?? ""}`}
                </span>
                <span className={styles.podcastActions}>
                  <button type="button" onClick={() => handleEdit(podcast)}>
                    edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(podcast)}
                    disabled={deletingKey === key}
                  >
                    {deletingKey === key ? "deleting…" : "delete"}
                  </button>
                </span>
              </div>
            )
          })}
        </div>
        {deleteError && <p className={styles.deleteError}>{deleteError}</p>}
      </section>
    </>
  )
}

export default EditPodcastManager
