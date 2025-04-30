import Heart from "../vectors/Heart"

interface Props {
  followed: boolean
}

const FollowIcon = (props: Props) => <Heart turnedOn={props.followed} />

export default FollowIcon
