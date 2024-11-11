import * as style from "./MemberCount.module.scss"

interface Props {
  memberCount: number
}

export default function MemberCount({ memberCount }: Props) {
  return (
    <h4 className={style.memberCount}>
      current members: <b>{memberCount}</b>
    </h4>
  )
}
