import type { StaticImageData } from "next/image"
import type { ComponentPropsWithoutRef, CSSProperties } from "react"

interface Props extends Omit<ComponentPropsWithoutRef<"span">, "color"> {
  src: StaticImageData | string
  size?: number
  width?: number
  height?: number
  // defaults to the admin text/icon accent, falling back to the surrounding
  // text color so non-admin contexts render as they do today
  color?: string
  alt?: string
}

const MaskedIcon = ({
  src,
  size = 20,
  width,
  height,
  color = "var(--fp-accent-text, currentColor)",
  alt = "",
  style,
  ...rest
}: Props) => {
  const url = typeof src === "string" ? src : src.src

  const maskStyle: CSSProperties = {
    display: "inline-block",
    flex: "0 0 auto",
    width: width ?? size,
    height: height ?? size,
    backgroundColor: color,
    maskImage: `url(${url})`,
    maskRepeat: "no-repeat",
    maskPosition: "center",
    maskSize: "contain",
    WebkitMaskImage: `url(${url})`,
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    WebkitMaskSize: "contain",
    ...style,
  }

  return (
    <span
      role="img"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={maskStyle}
      {...rest}
    />
  )
}

export default MaskedIcon
