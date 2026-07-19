import style from "./Heading.module.scss"

interface Props {
  children: React.ReactNode
}

export default function Heading({ children }: Props) {
  return (
    <hgroup className={style.heading}>
      <h1>female:pressure</h1>
      <div>
        <h2 className={style.subheadline}>
          database of people operating in music and club culture
        </h2>
        {children}
      </div>
    </hgroup>
  )
}
