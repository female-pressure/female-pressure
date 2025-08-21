import React, { useState, useRef, useEffect } from "react"
import classnames from "classnames"
import Image from "next/image"
import dropdownArrow from "../../../../public/symbols/arrow-down.svg"
import styles from "./CustomSelect.module.scss"

interface Props {
  options: { value: string; label: string }[]
  selected: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  className?: string
}

const CustomSelect = ({
  options,
  placeholder,
  selected,
  onChange,
  className,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const selectedOption = options.find((option) => option.value === selected)
  const displayValue = selectedOption ? selectedOption.label : placeholder

  const handleOptionClick = (value: string | null) => {
    onChange(value)
    setIsOpen(false)
  }

  return (
    <div className={styles.customSelectContainer} ref={dropdownRef}>
      <div
        className={classnames(styles.selectTrigger, className)}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={classnames(styles.selectValue, {
            [styles.hasValue]: !!selectedOption,
          })}
        >
          {displayValue}
        </span>
        <Image
          src={dropdownArrow}
          alt="dropdown arrow"
          width={18}
          height={10}
          className={classnames(styles.dropdownArrow, {
            [styles.rotated180]: isOpen,
          })}
        />
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          {placeholder && (
            <div
              key="__placeholder__"
              className={classnames(styles.dropdownItem, {
                [styles.selected]: selected === null,
              })}
              onClick={() => handleOptionClick(null)}
            >
              {placeholder}
            </div>
          )}
          {options.map(({ value, label }) => (
            <div
              key={value}
              className={classnames(styles.dropdownItem, {
                [styles.selected]: value === selected,
              })}
              onClick={() => handleOptionClick(value)}
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomSelect
