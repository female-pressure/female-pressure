// components/ServiceLinkIcon.tsx
import { memo } from "react"
import { getIconLinks } from "@/db/models/iconLinksModel"
import styles from "./ServiceIcon.module.scss"

type Props = {
  url: string
  size?: number
}

function getHostname(url: string): string | null {
  try {
    const hostname = new URL(url).hostname
    return hostname.replace(/^www\./, "")
  } catch (err) {
    return null
  }
}

function getRootDomain(hostname: string): string {
  const parts = hostname.split(".")
  if (parts.length > 1) {
    return parts.slice(-2).join(".")
  }
  return hostname
}

const ServiceIcon = memo(async function ServiceIcon({ url, size = 24 }: Props) {
  const hostname = getHostname(url)
  if (!hostname) return null

  const rootDomain = getRootDomain(hostname)
  const services = await getIconLinks()

  const matched = services.find((service) =>
    service.dom_parts.some(
      (dom) => rootDomain === `${dom}.com` || rootDomain.endsWith(`.${dom}`)
    )
  )

  const iconName = matched?.name || "web"

  return (
    <img
      src={`/footer/${iconName}.svg`}
      alt={`${matched?.name || "web"} icon`}
      width={size}
      height={size}
      className={styles.icon}
      loading="lazy"
    />
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
