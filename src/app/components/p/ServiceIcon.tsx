// components/ServiceIcon.tsx
import { memo } from "react"
import Image from "next/image"
import styles from "./ServiceIcon.module.scss"

type Props = {
  service?: string
  size?: number
}

const ServiceIcon = memo(function ServiceIcon({ service, size = 20 }: Props) {
  const iconName = service || "web"

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: size,
        minHeight: size,
      }}
    >
      <Image
        src={`/icons/${iconName}.svg`}
        alt={`${iconName} icon`}
        width={size}
        height={size}
        className={styles.icon}
        priority={true}
        onError={(e) => {
          // Fallback to web icon if the specific icon fails to load
          const target = e.target as HTMLImageElement
          if (iconName !== "web") {
            target.src = "/icons/web.svg"
          }
        }}
      />
    </div>
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
