interface Props {
  size?: number
}

const PauseIcon = ({ size = 12 }: Props) => (
  <svg
    viewBox="0 0 12 12"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="2" y="1.5" width="2.5" height="9" />
    <rect x="7.5" y="1.5" width="2.5" height="9" />
  </svg>
)

export default PauseIcon
