import classnames from "classnames"
import MaskedIcon from "@/components/shared/MaskedIcon"
import copySymbol from "../../../public/symbols/copySymbol.svg"
import styles from "@/components/form/Form.module.scss"

interface Props {
  copied: boolean
  onClick?: () => void
  alt?: string
  className?: string
}

const CopyIcon = ({ copied, onClick, alt = "copy", className }: Props) => (
  <MaskedIcon
    src={copySymbol}
    alt={alt}
    width={16}
    height={16}
    color="var(--fp-accent-text, var(--fp-teal))"
    onClick={onClick}
    className={classnames(
      styles.copyIcon,
      { [styles.iconCopied]: copied },
      className
    )}
  />
)

export default CopyIcon
