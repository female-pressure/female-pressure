"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import PageSizeControl from "@/components/admin/PageSizeControl"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import AnimatedEye from "@/components/shared/AnimatedEye"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES, JAPAN_LOGO } from "@/lib/projectImages"
import type { PageSize } from "@/interfaces/models/search"
import EditProjectsForm, { type ProjectItem } from "./EditProjectsForm"
import styles from "./page.module.scss"

type Props = {
  projects: ProjectItem[]
}

const projectKey = (item: Pick<ProjectItem, "year_from" | "project">) =>
  `${item.year_from} ${item.project}`

const logoUrl = (img: string) => buildAssetUrl(`images/project-logos/${img}`)

const EditProjectsManager = ({ projects }: Props) => {
  const router = useRouter()
  const { flash, clearFlash, showSuccess } = useFlash()
  const [rows, setRows] = useState(projects)
  const [projectToEdit, setProjectToEdit] = useState<ProjectItem | null>(null)
  const [projectToDelete, setProjectToDelete] = useState<ProjectItem | null>(
    null
  )
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const [highlightKey, setHighlightKey] = useState<string | null>(null)
  const highlightRowRef = useRef<HTMLDivElement>(null)
  const listSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setRows(projects)
  }, [projects])

  const sortedRows = useMemo(
    () =>
      [...rows].sort(
        (a, b) =>
          b.year_from - a.year_from || a.project.localeCompare(b.project)
      ),
    [rows]
  )

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  const pages = pageSize === "all" ? 0 : Math.ceil(sortedRows.length / pageSize)
  const pagedRows =
    pageSize === "all"
      ? sortedRows
      : sortedRows.slice(
          currentPage * pageSize,
          currentPage * pageSize + pageSize
        )

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  // after a save, page to the refreshed project and highlight it
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    const index = sortedRows.findIndex(
      (row) => projectKey(row) === justSavedKey
    )
    if (index === -1) {
      return
    }
    if (pageSize !== "all") {
      setCurrentPage(Math.floor(index / pageSize))
    }
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [sortedRows, justSavedKey, pageSize])

  useEffect(() => {
    if (!highlightKey) {
      return
    }
    const frame = requestAnimationFrame(() => {
      highlightRowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    })
    const timer = setTimeout(() => setHighlightKey(null), 3000)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [highlightKey])

  const handleEdit = (project: ProjectItem) => {
    setDeleteError(null)
    setProjectToEdit(project)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const requestDelete = (project: ProjectItem) => {
    setDeleteError(null)
    setProjectToDelete(project)
  }

  const confirmDelete = async () => {
    if (!projectToDelete) {
      return
    }
    const key = projectKey(projectToDelete)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch("/api/admin/projects", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year_from: projectToDelete.year_from,
          project: projectToDelete.project,
        }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? "failed to delete project")
        return
      }

      setRows((current) => current.filter((row) => projectKey(row) !== key))
      if (projectToEdit && projectKey(projectToEdit) === key) {
        setProjectToEdit(null)
      }
      setProjectToDelete(null)
      showSuccess("project deleted")
      router.refresh()
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "failed to delete project"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  const handlePagerChange = (page: number) => {
    setCurrentPage(page)
    requestAnimationFrame(() => {
      listSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }

  return (
    <>
      <div>
        <EditProjectsForm
          projectToEdit={projectToEdit}
          onCancelEdit={() => setProjectToEdit(null)}
          onSaved={(saved) => {
            setProjectToEdit(null)
            setJustSavedKey(`${saved.year_from} ${saved.project}`)
            setCurrentPage(0)
          }}
        />
      </div>

      <section ref={listSectionRef} className={styles.projectsSection}>
        <Flash flash={flash} onClear={clearFlash} />
        <h2>projects</h2>

        <PageSizeControl
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
          className={styles.pageSizeControlSpacing}
        />

        <div className={styles.projectsTable}>
          {pagedRows.length === 0 ? (
            <div className={styles.emptyRow}>no projects yet…</div>
          ) : (
            pagedRows.map((project) => {
              const key = projectKey(project)
              const isEditing =
                !!projectToEdit && projectKey(projectToEdit) === key
              const isHighlight = highlightKey === key
              return (
                <div
                  key={key}
                  ref={isHighlight ? highlightRowRef : undefined}
                  className={`${styles.projectRow} ${
                    isEditing ? styles.projectRowEditing : ""
                  } ${isHighlight ? styles.projectRowHighlight : ""}`}
                >
                  <div className={styles.projectLogo}>
                    {project.img === ANIMATED_EYE_IMAGES.factsDots ? (
                      <AnimatedEye className={styles.logoImage} />
                    ) : project.img === ANIMATED_EYE_IMAGES.diversityDots ? (
                      <AnimatedEye mirrored className={styles.logoImage} />
                    ) : (
                      <Image
                        src={logoUrl(project.img)}
                        alt={project.project}
                        width={0}
                        height={0}
                        unoptimized
                        className={`${styles.logoImage} ${
                          project.img === JAPAN_LOGO ? styles.japanLogo : ""
                        }`}
                      />
                    )}
                  </div>
                  <div className={styles.projectInfo}>
                    <div className={styles.projectName}>
                      {project.project}
                      {project.current ? (
                        <span className={styles.currentBadge}>current</span>
                      ) : null}
                    </div>
                    <div className={styles.projectYear}>{project.year}</div>
                  </div>
                  <span className={styles.projectActions}>
                    <button type="button" onClick={() => handleEdit(project)}>
                      edit
                    </button>
                    <button
                      type="button"
                      onClick={() => requestDelete(project)}
                    >
                      delete
                    </button>
                  </span>
                </div>
              )
            })
          )}
        </div>

        <PaginationFooter
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={handlePagerChange}
          pageSize={pageSize}
          scrollToTopOnChange={false}
          onShowAll={() => {
            setCurrentPage(0)
            handlePageSizeChange("all")
          }}
        />

        {deleteError && <p className={styles.deleteError}>{deleteError}</p>}
      </section>

      {projectToDelete && (
        <ConfirmModal
          heading="delete project?"
          confirmLabel={deletingKey ? "deleting…" : "delete project"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => {
            setProjectToDelete(null)
            setDeleteError(null)
          }}
        >
          this will permanently remove “{projectToDelete.project}” [
          {projectToDelete.year}].
        </ConfirmModal>
      )}
    </>
  )
}

export default EditProjectsManager
