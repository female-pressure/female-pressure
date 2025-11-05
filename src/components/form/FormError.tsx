import type { ReactNode } from "react"

type FormErrorMessage = ReactNode

import style from "./Form.module.scss"

interface Props {
  errors: FormErrorMessage[]
  showLineBreak?: boolean
}

const FormError = ({ errors, showLineBreak }: Props) => (
  <div className={style.errorMessage}>
    {errors.map((e, i) => {
      if (typeof e === "string") {
        return showLineBreak ? (
          <div
            key={i}
            dangerouslySetInnerHTML={{
              __html: e.replace(/\n/g, "<br />"),
            }}
          />
        ) : (
          <div key={i}>{e}</div>
        )
      }

      return <div key={i}>{e}</div>
    })}
  </div>
)

export default FormError
