import classnames from "classnames"
import style from "./MemberCount.module.scss"

interface Props {
  memberCount: number
  className?: string
}

export default function MemberCount({ className, memberCount }: Props) {
  return (
    <h5 className={classnames(style.memberCount, className)}>
      current members: <b>{memberCount}</b>
    </h5>
  )
}
