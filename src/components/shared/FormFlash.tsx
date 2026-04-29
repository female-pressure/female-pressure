import { startTransition } from "react"
import FlashMessage from "./FlashMessage"

interface Props {
  errorMessage?: string
  warningMessage?: string
  success?: boolean
  children: string
  reset: () => void
}

const FormFlash = ({
  children,
  errorMessage,
  warningMessage,
  success,
  reset,
}: Props) =>
  errorMessage !== undefined ? (
    <FlashMessage
      isVisible={true}
      variant="error"
      callback={() => startTransition(reset)}
    >
      {errorMessage}
    </FlashMessage>
  ) : warningMessage !== undefined ? (
    <FlashMessage
      isVisible={true}
      variant="warning"
      callback={() => startTransition(reset)}
    >
      {warningMessage}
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
