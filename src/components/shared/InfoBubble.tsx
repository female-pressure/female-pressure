import classnames from "classnames"
import Image from "next/image"
import { createContext, useContext } from "react"
import infoWarning from "../../../public/symbols/infoWarning.svg"
import styles from "./InfoBubble.module.scss"

// info bubbles show by default; wrap a subtree in
// <InfoBubbleVisibilityProvider value={false}> to suppress them
// (e.g. the admin profile-settings tab)
const InfoBubbleVisibilityContext = createContext(true)
export const InfoBubbleVisibilityProvider = InfoBubbleVisibilityContext.Provider

interface Props {
  children: React.ReactNode
  warning?: boolean
}

// inlined so the disc can follow the accent via currentColor; the "i" stays
// black. the warning keeps its own two-tone svg since it never themes.
const InfoIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width={16}
    height={16}
    viewBox="0 -1 18 18"
    fill="none"
    role="img"
    aria-label="info"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 17C13.9706 17 18 12.9706 18 8C18 3.02944 13.9706 -1 9 -1C4.02944 -1 0 3.02944 0 8C0 12.9706 4.02944 17 9 17Z"
      fill="currentColor"
    />
    <path
      d="M9.73999 12.2102C9.73999 12.4002 9.62999 12.5102 9.43999 12.5102H8.55999C8.36999 12.5102 8.25999 12.4002 8.25999 12.2102L8.30999 6.37023C8.30999 6.18023 8.41999 6.07023 8.60999 6.07023H9.38999C9.57999 6.07023 9.68999 6.18023 9.68999 6.37023L9.73999 12.2102ZM9.69999 4.57023C9.69999 4.76023 9.58999 4.87023 9.39999 4.87023H8.61999C8.42999 4.87023 8.31999 4.76023 8.31999 4.57023V3.79023C8.31999 3.60023 8.42999 3.49023 8.61999 3.49023H9.39999C9.58999 3.49023 9.69999 3.60023 9.69999 3.79023V4.57023Z"
      fill="black"
    />
  </svg>
)

const InfoBubble = ({ children, warning }: Props) => {
  const visible = useContext(InfoBubbleVisibilityContext)
  if (!visible) {
    return null
  }

  return (
    <div className={styles.infoBubble}>
      {warning ? (
        <Image src={infoWarning} alt="warning" width={16} height={16} />
      ) : (
        <InfoIcon className={styles.infoIcon} />
      )}
      <div className={classnames(styles.tooltip, warning && styles.warning)}>
        {children}
      </div>
    </div>
  )
}

export default InfoBubble
