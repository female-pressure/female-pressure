interface Props {
  size?: number
}

const PlayIcon = ({ size = 12 }: Props) => (
  <svg
    viewBox="0 0 12 12"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <polygon points="3,1.5 10.5,6 3,10.5" />
  </svg>
)

export default PlayIcon
