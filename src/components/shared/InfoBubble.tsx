import classnames from "classnames"
import Image from "next/image"
import infoSymbol from "../../../public/symbols/infoSymbol.svg"
import infoWarning from "../../../public/symbols/infoWarning.svg"
import styles from "./InfoBubble.module.scss"

interface Props {
  children: React.ReactNode
  warning?: boolean
}

const InfoBubble = ({ children, warning }: Props) => {
  return (
    <div className={styles.infoBubble}>
      <Image
        src={warning ? infoWarning : infoSymbol}
        alt={warning ? "warning" : "info"}
        width={16}
        height={16}
      />
      <div className={classnames(styles.tooltip, warning && styles.warning)}>
        {children}
      </div>
    </div>
  )
}

export default InfoBubble
