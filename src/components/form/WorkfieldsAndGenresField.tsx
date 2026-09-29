import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type FormError from "@/interfaces/FormError"
import React from "react"
import classnames from "classnames"
import FilterTree from "@/components/search/FilterTree"
import TagList from "@/components/form/TagList"
import InputError, { fieldAria } from "@/components/form/InputError"
import InfoBubble from "@/components/shared/InfoBubble"
import styles from "@/components/form/Form.module.scss"
import searchStyles from "@/components/search/search.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"

const aria = fieldAria("catalog")

interface WorkFieldsAndGenresFieldProps {
  availableWorkFields: WorkFields
  availableGenres: Genres
  selectedWorkFields: string[]
  selectedGenres: string[]
  handleWorkFieldSelect: (selected: string[]) => void
  handleGenreSelect: (selected: string[]) => void
  workFieldsOpen: boolean
  setWorkFieldsOpen: (open: boolean) => void
  genresOpen: boolean
  setGenresOpen: (open: boolean) => void
  workFieldsRef: React.RefObject<HTMLDivElement | null>
  genresRef: React.RefObject<HTMLDivElement | null>
  maxCatalogLimits: MaxCatalogLimits
  errors?: FormError
  showWorkFields?: boolean
  showGenres?: boolean
  workFieldsInfo?: React.ReactNode
  genresInfo?: React.ReactNode
  // the refused pills; the chooser turns red only when none is marked
  refusedRow?: { workfields?: number; genres?: number }
}

const WorkFieldsAndGenresField: React.FC<WorkFieldsAndGenresFieldProps> = ({
  availableWorkFields,
  availableGenres,
  selectedWorkFields,
  selectedGenres,
  handleWorkFieldSelect,
  handleGenreSelect,
  workFieldsOpen,
  setWorkFieldsOpen,
  genresOpen,
  setGenresOpen,
  workFieldsRef,
  genresRef,
  maxCatalogLimits,
  errors,
  refusedRow,
  showWorkFields = true,
  showGenres = true,
  workFieldsInfo = (
    <InfoBubble>
      you can add up to {maxCatalogLimits.work_fields} work fields to your
      profile and you must have at least one.
      <br />
      <br />
      grab and drag the tags to sort your work fields by importance.
    </InfoBubble>
  ),
  genresInfo = (
    <InfoBubble>
      you can add up to {maxCatalogLimits.genres} music genres to your profile.
      <br />
      <br />
      grab and drag the tags to sort your music genres by importance.
    </InfoBubble>
  ),
}) => (
  <div className={styles.formGroup}>
    {showWorkFields && (
      <>
        <div className={styles.labelGroup} data-field="workfields">
          <label className={styles.label}>
            work fields<span className={styles.asterisk}>*</span>
          </label>
          {workFieldsInfo}
        </div>
        <div ref={workFieldsRef} className={profileStyles.workFieldsContainer}>
          <FilterTree
            title="work field"
            header={
              <span
                className={classnames(
                  profileStyles.filterTreeHeader,
                  !!errors?.workfields &&
                    refusedRow?.workfields === undefined &&
                    !workFieldsOpen &&
                    profileStyles.filterTreeHeaderError
                )}
              >
                {workFieldsOpen
                  ? `you have selected ${selectedWorkFields.length} of ${maxCatalogLimits.work_fields} work fields`
                  : selectedWorkFields.length >= maxCatalogLimits.work_fields
                    ? "maximum number of work fields reached"
                    : selectedWorkFields.length === 0
                      ? "please select at least one work field."
                      : `choose max. ${maxCatalogLimits.work_fields} work fields`}
              </span>
            }
            presentation="sheet"
            mode="picker"
            selectedCount={selectedWorkFields.length}
            maxLimit={maxCatalogLimits.work_fields}
            isOpen={workFieldsOpen}
            toggleOpen={() => setWorkFieldsOpen(!workFieldsOpen)}
            isParentSelectable={false}
            availableFilters={availableWorkFields}
            selectedParents={selectedWorkFields}
            selectedChildren={selectedWorkFields}
            setSelectedParents={handleWorkFieldSelect}
            setSelectedChildren={handleWorkFieldSelect}
            resultCount={selectedWorkFields.length}
            hasError={
              !!errors?.workfields && refusedRow?.workfields === undefined
            }
            errorId={aria.id("workfields")}
          />
        </div>
        <TagList
          items={selectedWorkFields.map((f) => ({ key: f, label: f }))}
          tagStyle={searchStyles.workFieldTag}
          markedIndex={errors?.workfields ? refusedRow?.workfields : undefined}
          onRemove={(i) =>
            handleWorkFieldSelect(
              selectedWorkFields.filter((_, idx) => idx !== i)
            )
          }
          onReorder={(items) =>
            handleWorkFieldSelect(items.map((it) => it.key))
          }
        />
        {errors?.workfields && (
          <InputError id={aria.id("workfields")} error={errors.workfields} />
        )}
      </>
    )}

    {showGenres && (
      <>
        <br />
        <div className={styles.labelGroup} data-field="genres">
          <label className={styles.label}>music genres</label>
          {genresInfo}
        </div>
        <div ref={genresRef} className={profileStyles.genresContainer}>
          <FilterTree
            title="music genre"
            header={
              <span
                className={classnames(
                  profileStyles.filterTreeHeader,
                  !!errors?.genres &&
                    refusedRow?.genres === undefined &&
                    profileStyles.filterTreeHeaderError
                )}
              >
                {genresOpen
                  ? `you have selected ${selectedGenres.length} of ${maxCatalogLimits.genres} music genres`
                  : selectedGenres.length >= maxCatalogLimits.genres
                    ? "maximum number of music genres reached"
                    : `choose max. ${maxCatalogLimits.genres} music genres`}
              </span>
            }
            presentation="sheet"
            mode="picker"
            selectedCount={selectedGenres.length}
            maxLimit={maxCatalogLimits.genres}
            isOpen={genresOpen}
            toggleOpen={() => setGenresOpen(!genresOpen)}
            isParentSelectable={true}
            availableFilters={availableGenres}
            selectedParents={selectedGenres}
            selectedChildren={selectedGenres}
            setSelectedParents={handleGenreSelect}
            setSelectedChildren={handleGenreSelect}
            resultCount={selectedGenres.length}
            hasError={!!errors?.genres && refusedRow?.genres === undefined}
            errorId={aria.id("genres")}
          />
        </div>
        <TagList
          items={selectedGenres.map((g) => ({ key: g, label: g }))}
          tagStyle={searchStyles.genreTag}
          markedIndex={errors?.genres ? refusedRow?.genres : undefined}
          onRemove={(i) =>
            handleGenreSelect(selectedGenres.filter((_, idx) => idx !== i))
          }
          onReorder={(items) => handleGenreSelect(items.map((it) => it.key))}
        />
        {errors?.genres && (
          <InputError id={aria.id("genres")} error={errors.genres} />
        )}
      </>
    )}
  </div>
)

export default WorkFieldsAndGenresField
