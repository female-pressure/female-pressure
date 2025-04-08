export const dynamic = "force-dynamic"
import ProfileData from "../components/p/ProfileData"
import dummyData from "./dummy.json"
import { getIconLinks } from "@/db/models/iconLinksModel"

const ProfilePage = async () => {
  const icons = await getIconLinks()
  console.log(icons)

  return (
    <section>
      <ProfileData member={dummyData} services={icons} />
    </section>
  )
}

export default ProfilePage
