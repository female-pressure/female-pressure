import style from "./Form.module.scss"

type FormErrorMessage = React.ReactNode

interface Props {
  errors: FormErrorMessage[]
  showLineBreak?: boolean
}

const FormError = ({ errors, showLineBreak }: Props) => (
  <div className={style.formError}>
    {errors.map((e, i) => {
      // If it's a string, convert \n → <br /> only if showLineBreak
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
