import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type FormError from "@/interfaces/FormError"
import React, { useId, useState } from "react"
import LocationSearchField from "@/components/form/LocationSearchField"
import TagList from "@/components/form/TagList"
import InputError from "@/components/form/InputError"
import styles from "@/components/form/Form.module.scss"
import searchStyles from "@/components/search/search.module.scss"
import InfoBubble from "@/components/shared/InfoBubble"

interface LocationsFieldProps {
  locations: Array<{ geoId: string; name: string }>
  setLocations: (locations: Array<{ geoId: string; name: string }>) => void
  removeLocation: (index: number) => void
  locationsOpen: boolean
  setLocationsOpen: (open: boolean) => void
  locationRef: React.RefObject<HTMLDivElement | null>
  maxCatalogLimits: MaxCatalogLimits
  errors?: FormError
  onType?: () => void
  infoBubble?: React.ReactNode
  // the refused location's pill
  refusedRow?: number
}

const LocationsField: React.FC<LocationsFieldProps> = ({
  locations,
  setLocations,
  removeLocation,
  locationsOpen,
  setLocationsOpen,
  locationRef,
  maxCatalogLimits,
  errors,
  onType,
  refusedRow,
  infoBubble = (
    <InfoBubble>
      you can add up to {maxCatalogLimits.locations} locations and you must have
      at least one. the first location is where you are primarily based at.
      <br />
      <br />
      grab and drag the tags to reorder your locations.
    </InfoBubble>
  ),
}) => {
  const [searchError, setSearchError] = useState<string | null>(null)
  const messageId = useId()
  const hasMessage = !!errors?.locations?.length

  return (
    // data-field lets a form scroll to this field, see useScrollToField
    <div className={styles.formGroup} data-field="locations">
      {searchError && (
        <InputError
          error={searchError}
          style={{ marginTop: 0, marginBottom: "0.5rem" }}
        />
      )}
      <div className={styles.labelGroup}>
        <label className={styles.label}>
          location<span className={styles.asterisk}>*</span>
        </label>
        {infoBubble}
      </div>
      <LocationSearchField
        ref={locationRef}
        locations={locations}
        setLocations={setLocations}
        isDropdownOpen={locationsOpen}
        setIsDropdownOpen={setLocationsOpen}
        onType={onType}
        placeholder={
          locations.length >= maxCatalogLimits.locations
            ? "maximum number of locations reached"
            : locations.length === 0
              ? "please select at least one location."
              : `search and select max. ${maxCatalogLimits.locations} locations`
        }
        // red only when no pill is marked
        hasError={!!errors?.locations && refusedRow === undefined}
        errorId={hasMessage ? messageId : undefined}
        disabled={locations.length >= maxCatalogLimits.locations}
        onSearchError={setSearchError}
      />
      <TagList
        items={locations.map((l) => ({ key: l.geoId, label: l.name }))}
        tagStyle={searchStyles.locationTag}
        markedIndex={errors?.locations ? refusedRow : undefined}
        onRemove={removeLocation}
        onReorder={(items) =>
          setLocations(items.map((it) => ({ geoId: it.key, name: it.label })))
        }
      />
      {errors?.locations && (
        <InputError id={messageId} error={errors.locations} />
      )}
    </div>
  )
}

export default LocationsField
