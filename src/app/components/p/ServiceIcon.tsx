// components/ServiceLinkIcon.tsx
import { memo, Suspense } from "react"
import Image from "next/image"
import { getIconLinks } from "@/db/models/iconLinksModel"
import styles from "./ServiceIcon.module.scss"

type Props = {
  url: string
  size?: number
}

function getHostname(url: string): string | null {
  try {
    // Add https:// if no protocol is present
    const urlWithProtocol =
      url.startsWith("http://") || url.startsWith("https://")
        ? url
        : `https://${url}`

    const hostname = new URL(urlWithProtocol).hostname
    return hostname.replace(/^www\./, "")
  } catch (err) {
    // eslint-disable-next-line no-console
    console.log("Error parsing hostname", err)
    return null
  }
}

function getRootDomain(hostname: string): string {
  const parts = hostname.split(".")
  if (parts.length > 1) {
    // Get the domain without the TLD
    return parts.slice(0, -1).join(".")
  }
  return hostname
}

const IconRenderer = memo(async function IconRenderer({
  url,
  size = 24,
}: Props) {
  const hostname = getHostname(url)
  if (!hostname) return null

  const rootDomain = getRootDomain(hostname)
  const services = await getIconLinks()

  const matched = services.find((service) =>
    service.dom_parts.some(
      (dom) => rootDomain === dom || rootDomain.endsWith(`.${dom}`)
    )
  )

  const iconName = matched?.name || "web"

  return (
    <Image
      src={`/icons/${iconName}.svg`}
      alt={`${matched?.name || "web"} icon`}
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
