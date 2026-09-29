import Image from "next/image"

import errorMark from "../../../public/symbols/errorMark.svg"

// the "!" where neither .inputError nor DragHandle draws it
const ErrorMark = ({ className }: { className?: string }) => (
  <Image
    src={errorMark}
    alt=""
    aria-hidden="true"
    width={18}
    height={18}
    className={className}
  />
)

export default ErrorMark
