// components/ServiceLinkIcon.tsx
import { memo, Suspense } from "react"
import Image from "next/image"
import styles from "./ServiceIcon.module.scss"

type Props = {
  service?: string
  size?: number
}

const IconRenderer = memo(async function IconRenderer({
  service,
  size = 24,
}: Props) {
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

IconRenderer.displayName = "IconRenderer"

const ServiceIcon = memo(function ServiceIcon(props: Props) {
  return (
    <Suspense
      fallback={
        <div
          style={{
            width: props.size || 24,
            height: props.size || 24,
            backgroundColor: "#3bc0a3",
            borderRadius: "50%",
          }}
        />
      }
    >
      <IconRenderer {...props} />
    </Suspense>
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
