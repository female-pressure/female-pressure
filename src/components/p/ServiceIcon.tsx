"use client"

import { memo } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"

type Props = {
  service?: string
  size?: number
  color?: string
}

const ServiceIcon = memo(function ServiceIcon({
  service,
  size = 20,
  color = "var(--fp-accent-text, var(--fp-teal))",
}: Props) {
  // every medium in media_catalog has public/icons/<name>.svg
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
      <MaskedIcon
        src={`/icons/${iconName}.svg`}
        alt={`${iconName} icon`}
        size={size}
        color={color}
      />
    </div>
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
