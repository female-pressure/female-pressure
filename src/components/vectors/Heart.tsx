interface Props {
  turnedOn: boolean
  className?: string
  color?: string
}

const Heart = ({ turnedOn, className, color = "#4BE18D" }: Props) => (
  <svg
    width={28}
    height={24}
    viewBox="0 0 28 24"
    fill={turnedOn ? color : "none"}
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g>
      <path
        d="M20.25 0C17.669 0 15.409 1.11 14 2.986 12.591 1.11 10.331 0 7.75 0A7.76 7.76 0 0 0 0 7.75c0 8.75 12.974 15.833 13.526 16.125a1 1 0 0 0 .948 0C15.026 23.582 28 16.5 28 7.75A7.76 7.76 0 0 0 20.25 0M14 21.85c-2.283-1.33-12-7.389-12-14.1A5.757 5.757 0 0 1 7.75 2c2.431 0 4.473 1.295 5.325 3.375a1 1 0 0 0 1.85 0C15.777 3.291 17.819 2 20.25 2A5.757 5.757 0 0 1 26 7.75c0 6.701-9.72 12.769-12 14.1"
        fill={color}
        color={color}
      />
      {turnedOn ? (
        <path
          d="M7.1 0.949951L10.66 1.99995L14 4.58995L17.85 1.44995H22L26 4.24995V11.36L19.46 19.57L14 22.62L8.54 19.74L2 12.8L0 7.74995L2.87 3.48995L7.1 0.949951Z"
          fill={color}
          color={color}
        />
      ) : null}
    </g>
  </svg>
)

export default Heart
