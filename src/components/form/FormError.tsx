import type { ReactNode } from "react"

type FormErrorMessage = ReactNode

import style from "./Form.module.scss"

interface Props {
  errors: FormErrorMessage[]
  showLineBreak?: boolean
  // a field's aria-describedby points here, see fieldAria
  id?: string
}

const FormError = ({ errors, showLineBreak, id }: Props) => (
  <div id={id} className={style.errorMessage}>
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
