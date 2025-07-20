// components/ServiceIcon.tsx
import { memo } from "react"
import Image from "next/image"
import styles from "./ServiceIcon.module.scss"

type Props = {
  service?: string
  size?: number
}

const ServiceIcon = memo(function ServiceIcon({ service, size = 24 }: Props) {
  const iconName = service || "web"

  return (
    <Image
      src={`/icons/${iconName}.svg`}
      alt={`${iconName} icon`}
      width={size}
      height={size}
      className={styles.icon}
      loading="lazy"
    />
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
