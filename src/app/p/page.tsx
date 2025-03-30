export const dynamic = "force-dynamic"
import ProfileData from "../components/p/ProfileData"
import dummyData from "./dummy.json"

const ProfilePage = async () => {

  return (
    <section>
      <h1>{dummyData.name}</h1>
      <ProfileData
        member={dummyData}
      />
    </section>
  )
}

export default ProfilePage
