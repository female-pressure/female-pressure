import Image from "next/image"
import infoSymbol from "../../../../public/symbols/infoSymbol.svg"
import styles from "./InfoBubble.module.scss"

interface Props {
  children: React.ReactNode
}

const InfoBubble = ({ children }: Props) => {
  return (
    <div className={styles.infoBubble}>
      <Image src={infoSymbol} alt="info" width={16} height={16} />
      <div className={styles.tooltip}>{children}</div>
    </div>
  )
}

export default InfoBubble
