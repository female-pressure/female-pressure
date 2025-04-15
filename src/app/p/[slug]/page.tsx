export const dynamic = "force-dynamic"
import ProfileData from "../../components/p/ProfileData"
import dummyData from "../dummy.json"

const ProfilePage = () => {
  const member = dummyData

  return (
    <section>
      <ProfileData member={member} />
    </section>
  )
}

export default ProfilePage
