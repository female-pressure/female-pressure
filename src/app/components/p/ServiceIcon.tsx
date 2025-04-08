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
    const cleaned = hostname.replace(/^www\./, "")
    console.log("[ServiceLinkIcon] Parsed hostname:", cleaned)
    return cleaned
  } catch (err) {
    console.error("[ServiceLinkIcon] Invalid URL:", url, err)
    return null
  }
}

function getRootDomain(hostname: string): string {
  const parts = hostname.split(".")
  if (parts.length > 1) {
    return parts.slice(-2).join(".")
  }
  return hostname // Fallback to hostname if it's a single part domain
}

const ServiceIcon = memo(async function ServiceIcon({ url, size = 24 }: Props) {
  console.log("[ServiceLinkIcon] Received URL:", url)

  const hostname = getHostname(url)
  if (!hostname) {
    console.warn(
      "[ServiceLinkIcon] Skipping rendering due to invalid hostname."
    )
    return null
  }

  const rootDomain = getRootDomain(hostname) // Get the root domain
  console.log("[ServiceLinkIcon] Root domain extracted:", rootDomain)

  const services = await getIconLinks()
  console.log("[ServiceLinkIcon] Fetched services:", services)

  const matched = services.find((service) =>
    service.dom_parts.some(
      (dom) => rootDomain === `${dom}.com` || rootDomain.endsWith(`.${dom}`)
    )
  )

  if (matched) {
    console.log("[ServiceLinkIcon] Matched service:", matched.name)
  } else {
    console.warn(
      "[ServiceLinkIcon] No matching service found for hostname:",
      hostname
    )
  }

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
