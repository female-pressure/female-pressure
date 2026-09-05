"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useHighlightRow } from "@/hooks/useHighlightRow"
import { scrollToRef } from "@/lib/scroll"
import { useRowDelete } from "@/hooks/useRowDelete"
import { deleteJson } from "@/lib/http"
import PageSizeControl from "@/components/admin/PageSizeControl"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import AnimatedEye from "@/components/shared/AnimatedEye"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES, JAPAN_LOGO } from "@/lib/projectImages"
import type { PageSize } from "@/interfaces/models/search"
import EditProjectsForm from "./EditProjectsForm"
import type { ProjectAdminRow } from "@/db/models/projectsModel"
import styles from "./page.module.scss"

type Props = {
  projects: ProjectAdminRow[]
}

const projectKey = (item: Pick<ProjectAdminRow, "year_from" | "project">) =>
  `${item.year_from} ${item.project}`

const logoUrl = (img: string) => buildAssetUrl(`images/project-logos/${img}`)

const EditProjectsManager = ({ projects }: Props) => {
  const router = useRouter()
  const { flash, clearFlash, deleteSuccess } = useFlash()
  const [rows, setRows] = useState(projects)
  const [projectToEdit, setProjectToEdit] = useState<ProjectAdminRow | null>(
    null
  )
  const {
    itemToDelete: projectToDelete,
    deletingKey,
    deleteError,
    clearDeleteError,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useRowDelete<ProjectAdminRow>({
    keyOf: projectKey,
    request: (item) =>
      deleteJson("/api/admin/projects", {
        year_from: item.year_from,
        project: item.project,
      }),
    onDeleted: (item) => {
      const key = projectKey(item)
      setRows((current) => current.filter((row) => projectKey(row) !== key))
      if (projectToEdit && projectKey(projectToEdit) === key) {
        setProjectToEdit(null)
      }
      deleteSuccess("project deleted")
      router.refresh()
    },
    errorMessage: "failed to delete project",
  })
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const { highlightKey, setHighlightKey, highlightRowRef } = useHighlightRow()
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

  const handleEdit = (project: ProjectAdminRow) => {
    clearDeleteError()
    setProjectToEdit(project)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const handlePagerChange = (page: number) => {
    setCurrentPage(page)
    scrollToRef(listSectionRef)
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
          onCancel={cancelDelete}
        >
          this will permanently remove “{projectToDelete.project}” [
          {projectToDelete.year}]
        </ConfirmModal>
      )}
    </>
  )
}

export default EditProjectsManager
