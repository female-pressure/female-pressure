import User from "./User"

export interface Authentication {
  user: User
  token: string
}

export interface Action {
  type: "LOGIN" | "LOGOUT"
  authentication?: Authentication
}
