interface Props {
  active: boolean
  direction: "asc" | "desc"
}

const ACTIVE_COLOR = "#19B8D0"
const INACTIVE_COLOR = "black"
const INACTIVE_OPACITY = 0.5

/**
 * When active, the arrow that represents the current direction is highlighted
 * in a color (#19B8D0); the other arrow stays black.
 * When inactive, both arrows are black with reduced opacity.
 *
 * Up arrow   = ascending  (asc)
 * Down arrow = descending (desc)
 */
const AdminSortIcon = ({ active, direction }: Props) => {
  const upColor = active && direction === "asc" ? ACTIVE_COLOR : INACTIVE_COLOR
  const downColor =
    active && direction === "desc" ? ACTIVE_COLOR : INACTIVE_COLOR
  const opacity = active ? 1 : INACTIVE_OPACITY

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Up arrow */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.88255 0.054427L4.69329 0.180236L0.197701 4.67493C-0.40647 5.2791 0.511142 6.19653 1.11531 5.59254L4.49214 2.21553V15.1668C4.49214 16.021 5.78989 16.021 5.78989 15.1668L5.78898 2.21553L9.166 5.59254C9.77017 6.19671 10.6876 5.2791 10.0836 4.67493L5.59991 0.190329C5.41156 0.00522093 5.13272 -0.0546194 4.88255 0.0542467V0.054427Z"
        fill={upColor}
      />
      {/* Down arrow */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.8847 10.2227C19.4889 9.61853 20.4063 10.5361 19.8024 11.1403L15.3068 15.6359C15.0685 15.8708 14.6604 15.8818 14.4001 15.6249L9.91645 11.1403C9.31228 10.5361 10.2299 9.61871 10.8341 10.2227L14.2111 13.5997V0.648437C14.2111 -0.205729 15.5088 -0.205729 15.5088 0.648437V13.5997L18.8847 10.2227Z"
        fill={downColor}
      />
    </svg>
  )
}

export default AdminSortIcon
