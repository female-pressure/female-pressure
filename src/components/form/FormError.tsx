import style from "./Form.module.scss"

type FormErrorMessage = React.ReactNode

interface Props {
  errors: FormErrorMessage[]
}

const FormError = ({ errors }: Props) => (
  <div className={style.formError}>
    {errors.map((e, i) => {
      // If it's a string, convert \n → <br />
      if (typeof e === "string") {
        return (
          <div
            key={i}
            dangerouslySetInnerHTML={{
              __html: e.replace(/\n/g, "<br />"),
            }}
          />
        )
      }

      // Otherwise, render React nodes normally
      return <div key={i}>{e}</div>
    })}
  </div>
)

export default FormError
