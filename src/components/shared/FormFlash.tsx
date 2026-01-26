import { startTransition } from "react"
import FlashMessage from "./FlashMessage"

interface Props {
  errorMessage?: string
  success?: boolean
  children: string
  reset: () => void
}

const FormFlash = ({ children, errorMessage, success, reset }: Props) =>
  errorMessage !== undefined ? (
    <FlashMessage
      isVisible={true}
      variant="error"
      callback={() => startTransition(reset)}
    >
      {errorMessage}
    </FlashMessage>
  ) : success ? (
    <FlashMessage
      isVisible={success}
      variant="success"
      callback={() => startTransition(reset)}
    >
      {children}
    </FlashMessage>
  ) : null

export default FormFlash
