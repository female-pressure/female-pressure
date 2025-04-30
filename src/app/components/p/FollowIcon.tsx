import Heart from "../vectors/Heart"

interface Props {
  followed: boolean
  className?: string
}

const FollowIcon = (props: Props) => (
  <Heart turnedOn={props.followed} className={props.className} />
)

export default FollowIcon
