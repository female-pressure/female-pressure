"use client"

import { useEffect, useId, useState } from "react"
import classnames from "classnames"
import Image from "next/image"

import {
  duplicateEntryError,
  duplicateLinkError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"
import {
  normalizeWebLink,
  profileSettingsValidators,
  urlKey,
  urlValidator,
} from "@/lib/validation/validators"

import InputError, { invalidAria } from "./InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"
import ServiceIcon from "@/components/p/ServiceIcon"
import SortableFieldList from "@/components/shared/SortableFieldList"
import DragHandle from "@/components/shared/DragHandle"

import addSymbol from "../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"

import addableStyles from "./AddableField.module.scss"
import webLinkStyles from "./WebLinkGroupField.module.scss"
import formStyles from "./Form.module.scss"
import { makeId } from "@/lib/id"

import styles from "./AffiliationGroupField.module.scss"

interface Affiliation {
  name: string
  url: string | null
}

interface Props {
  values: Affiliation[]
  onChange: (values: Affiliation[]) => void
  maxFields: number
  // a refused save is traced to the group, and to one row where the database
  // named its rank. without a column it marks the links, and a named row's
  // name too
  hasError?: boolean
  // the column the database named, in the form's spelling: it decides which of
  // a row's two inputs is marked, the links when there is none
  refusedColumn?: string
  refusedRow?: number
  readOnly?: boolean
  placeholder?: string
  // the id of the message under the whole field, see fieldAria
  errorId?: string
}

interface Entry {
  id: string
  value: Affiliation
}

const isValidUrl = (url: string | null | undefined): boolean =>
  !!url && urlValidator.safeParse(url).success

// the rule the schema applies to an affiliation name, so the row says what the
// note above the save button would otherwise only point at
const nameRuleError = (name: string): string | null => {
  const result = profileSettingsValidators.affiliation.safeParse(name)
  return result.success
    ? null
    : (result.error.issues[0]?.message ?? "invalid value")
}

const AffiliationGroupField = (props: Props) => {
  const messageId = useId()
  // a column this group has no input for marks nothing. a row refused without
  // a column [e.g. a cap] marks its name too
  const refusedName =
    props.refusedColumn === "name" ||
    (props.refusedColumn === undefined && props.refusedRow !== undefined)
  const refusedLink =
    props.refusedColumn === undefined || props.refusedColumn === "webLink"
  const rowRefused = (index: number) =>
    !!props.hasError &&
    (props.refusedRow === undefined || props.refusedRow === index)

  const values = props.values ?? []
  const placeholder = props.placeholder ?? "affiliation"

  const [ids, setIds] = useState<string[]>(() => values.map(() => makeId()))
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)
  const [currentName, setCurrentName] = useState("")
  const [currentNameError, setCurrentNameError] = useState<string | null>(null)
  // ids of rows whose url failed validation on blur (validate on blur, not while typing)
  const [urlErrorIds, setUrlErrorIds] = useState<Set<string>>(() => new Set())

  // stable per-row ids for drag-and-drop, kept in lockstep with values
  useEffect(() => {
    setIds((prev) =>
      prev.length === values.length
        ? prev
        : values.map((_, i) => prev[i] ?? makeId())
    )
  }, [values.length])

  const setUrlError = (id: string, hasError: boolean) =>
    setUrlErrorIds((prev) => {
      if (prev.has(id) === hasError) {
        return prev
      }
      const next = new Set(prev)
      if (hasError) {
        next.add(id)
      } else {
        next.delete(id)
      }
      return next
    })

  const isDuplicateUrl = (
    url: string | null | undefined,
    skipIndex?: number
  ): boolean => {
    const u = urlKey(url)
    if (!u) {
      return false
    }
    return values
      .filter((_, i) => i !== skipIndex)
      .some((v) => urlKey(v.url) === u)
  }

  const normalizeName = (s: string) => s.trim().toLowerCase()

  const isDuplicateName = (name: string, skipIndex?: number): boolean => {
    const n = normalizeName(name)
    if (!n) {
      return false
    }
    return values
      .filter((_, i) => i !== skipIndex)
      .some((v) => normalizeName(v.name) === n)
  }

  const getNameError = (row: Affiliation, index: number): string | null => {
    if (row.name.trim() === "") {
      return null
    }
    // duplicate name only flags on the row being edited (matches web-links UX)
    if (lastEditedIndex === index && isDuplicateName(row.name, index)) {
      return duplicateEntryError
    }
    // the name rule applies to every row, as it does for aliases and bands
    return nameRuleError(row.name)
  }

  const updateRow = (index: number, patch: Partial<Affiliation>) => {
    setLastEditedIndex(index)
    props.onChange(values.map((v, i) => (i === index ? { ...v, ...patch } : v)))
  }

  const removeRow = (index: number, id: string) => {
    setLastEditedIndex(null)
    setUrlError(id, false)
    setIds((prev) => prev.filter((_, i) => i !== index))
    props.onChange(values.filter((_, i) => i !== index))
  }

  const handleReorder = (reordered: Entry[]) => {
    setLastEditedIndex(null)
    setIds(reordered.map((e) => e.id))
    props.onChange(reordered.map((e) => e.value))
  }

  const addAffiliation = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) {
      return
    }
    if (isDuplicateName(trimmed)) {
      setCurrentNameError(duplicateEntryError)
      return
    }
    const ruleError = nameRuleError(trimmed)
    if (ruleError) {
      setCurrentNameError(ruleError)
      return
    }
    setIds((prev) => [...prev, makeId()])
    props.onChange([...values, { name: trimmed, url: null }])
    setCurrentName("")
    setCurrentNameError(null)
    setLastEditedIndex(null)
  }

  const canAddMore = values.length < props.maxFields

  const entries: Entry[] = values.map((value, index) => ({
    id: ids[index] ?? `tmp-${index}`,
    value,
  }))

  // optional link sub-field: generic weblink icon becomes an "open in new tab"
  // shortcut once the url is valid; validation runs on blur, not while typing
  const urlErrorOf = (row: Affiliation, index: number, id: string) => {
    // duplicate only flags on the row being edited, as the name check does
    const duplicate =
      lastEditedIndex === index && isDuplicateUrl(row.url, index)
    return { duplicate, urlError: urlErrorIds.has(id) || duplicate }
  }

  // a refused save marks every row with a link, or only the refused row
  const urlOutlined = (row: Affiliation, index: number, id: string) =>
    urlErrorOf(row, index, id).urlError ||
    (rowRefused(index) && refusedLink && !!row.url)

  // a row with a name, when the name column or the whole row was refused
  const nameOutlined = (row: Affiliation, index: number) =>
    !!getNameError(row, index) ||
    (rowRefused(index) && refusedName && !!row.name)

  const renderUrlInput = (row: Affiliation, index: number, id: string) => {
    const valid = isValidUrl(row.url)
    const { duplicate, urlError } = urlErrorOf(row, index, id)
    const outlined = urlOutlined(row, index, id)
    return (
      <div>
        <div className={webLinkStyles.webLinkInputContainer}>
          <div
            className={classnames(
              webLinkStyles.inputIconLeft,
              outlined && "errorIcon"
            )}
          >
            {valid ? (
              <a
                href={row.url as string}
                target="_blank"
                rel="noreferrer noopener"
                className={webLinkStyles.iconLink}
                title={row.url as string}
                aria-label="open link in a new tab"
              >
                <ServiceIcon service="web" size={18} />
              </a>
            ) : (
              <ServiceIcon service="web" size={18} />
            )}
          </div>
          <input
            type="text"
            value={row.url ?? ""}
            onChange={(e) => {
              updateRow(index, { url: e.target.value || null })
              setUrlError(id, false)
            }}
            onBlur={(e) => {
              const trimmed = e.target.value.trim()
              updateRow(index, { url: normalizeWebLink(trimmed) || null })
              setUrlError(id, trimmed !== "" && !isValidUrl(trimmed))
              // show the start of a long link, not the end
              e.currentTarget.scrollLeft = 0
            }}
            placeholder="add affiliation link [optional]"
            className={classnames(
              formStyles.input,
              outlined && [formStyles.inputError, formStyles.inputErrorInEntry]
            )}
            readOnly={props.readOnly}
            {...invalidAria(
              outlined,
              urlError ? `${messageId}-url-${index}` : props.errorId
            )}
          />
        </div>
        {urlError && (
          <InputError
            id={`${messageId}-url-${index}`}
            error={duplicate ? duplicateLinkError : invalidUrlError}
          />
        )}
      </div>
    )
  }

  const renderNameInput = (
    row: Affiliation,
    index: number,
    id: string,
    nameError: string | null,
    outlined: boolean
  ) => (
    <div className={addableStyles.addableInputGroup}>
      <input
        type="text"
        value={row.name}
        onChange={(e) => updateRow(index, { name: e.target.value })}
        onBlur={(e) => {
          if (e.target.value.trim() === "") {
            removeRow(index, id)
            return
          }
          setLastEditedIndex(index)
        }}
        placeholder={placeholder}
        className={classnames(
          formStyles.input,
          addableStyles.inputWithIcon,
          outlined && [formStyles.inputError, formStyles.inputErrorInEntry]
        )}
        readOnly={props.readOnly}
        {...invalidAria(
          outlined,
          nameError ? `${messageId}-name-${index}` : props.errorId
        )}
      />
      {!props.readOnly && (
        <MaskedIcon
          src={xSymbol}
          alt="remove affiliation"
          width={18}
          height={18}
          onClick={() => removeRow(index, id)}
          color={outlined ? "#f82e65" : "var(--fp-accent-text, #3bc0a3)"}
          className={addableStyles.inputIcon}
        />
      )}
    </div>
  )

  const renderRow = (row: Affiliation, index: number, id: string) => {
    const nameError = getNameError(row, index)
    return (
      <div className={styles.affiliationUnit}>
        <div>
          {renderNameInput(row, index, id, nameError, nameOutlined(row, index))}
          {nameError && (
            <InputError id={`${messageId}-name-${index}`} error={nameError} />
          )}
        </div>
        {renderUrlInput(row, index, id)}
      </div>
    )
  }

  return (
    <div className={styles.affiliationField}>
      {entries.length > 0 &&
        (props.readOnly ? (
          entries.map(({ id, value }, index) => (
            <div key={id}>{renderRow(value, index, id)}</div>
          ))
        ) : (
          <SortableFieldList
            items={entries}
            getId={(e) => e.id}
            onReorder={handleReorder}
            layout="stack"
            renderItem={({ item, handleProps }) => {
              const index = entries.findIndex((e) => e.id === item.id)
              return (
                <>
                  <DragHandle
                    {...handleProps}
                    marked={
                      nameOutlined(item.value, index) ||
                      urlOutlined(item.value, index, item.id)
                    }
                  />
                  <div className={addableStyles.sortableRowContent}>
                    {renderRow(item.value, index, item.id)}
                  </div>
                </>
              )
            }}
          />
        ))}

      {!props.readOnly && canAddMore && (
        <div>
          <div className={addableStyles.addableInputGroup}>
            <input
              type="text"
              value={currentName}
              onChange={(e) => {
                setCurrentName(e.target.value)
                if (currentNameError) {
                  setCurrentNameError(null)
                }
              }}
              placeholder={placeholder}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addAffiliation(currentName)
                }
              }}
              onBlur={() => {
                if (currentName.trim()) {
                  addAffiliation(currentName)
                }
              }}
              className={classnames(
                formStyles.input,
                addableStyles.inputWithIcon,
                currentNameError && formStyles.inputError
              )}
              {...invalidAria(!!currentNameError, `${messageId}-new`)}
            />
            <div
              className={classnames(addableStyles.addSymbolWrapper, {
                [addableStyles.errorState]: currentNameError,
              })}
              onClick={() => {
                if (currentNameError) {
                  setCurrentName("")
                  setCurrentNameError(null)
                  return
                }
                addAffiliation(currentName)
              }}
            >
              <Image
                src={currentNameError ? xSymbol : addSymbol}
                alt={currentNameError ? "clear" : "add"}
                width={18}
                height={18}
              />
            </div>
          </div>
          {currentNameError && (
            <InputError id={`${messageId}-new`} error={currentNameError} />
          )}
        </div>
      )}
    </div>
  )
}

export default AffiliationGroupField
