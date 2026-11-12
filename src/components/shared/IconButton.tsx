import type { ComponentPropsWithoutRef } from "react"
import classnames from "classnames"

interface Props extends Omit<ComponentPropsWithoutRef<"button">, "type"> {
  label: string
}

// the icon inside is decoration, the label names the action
const IconButton = ({ label, className, children, ...rest }: Props) => (
  <button
    type="button"
    aria-label={label}
    className={classnames("iconButton", className)}
    {...rest}
  >
    {children}
  </button>
)

export default IconButton
