import style from "./Form.module.scss"

type FormErrorMessage = string

interface Props {
  errors: FormErrorMessage[]
}

const FormError = ({ errors }: Props) => (
  <div className={style.formError}>
    {errors.map((e, i) => (
      <p key={i}>{e}</p>
    ))}
  </div>
)

export default FormError
