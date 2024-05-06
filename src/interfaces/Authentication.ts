import User from "./User"

interface Authentication {
  user: User
  token: string
  authenticated: boolean
}

export default Authentication
