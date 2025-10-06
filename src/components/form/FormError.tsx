import style from "./Form.module.scss"

type FormErrorMessage = React.ReactNode

interface Props {
  errors: FormErrorMessage[]
}

const FormError = ({ errors }: Props) => (
  <div className={style.formError}>
    {errors.map((e, i) => (
      <div key={i}>{e}</div>
    ))}
  </div>
)

export default FormError
