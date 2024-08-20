import Authentication from "@/interfaces/Authentication"

export interface Action {
  type: "LOGIN" | "LOGOUT"
  payload?: Authentication
}

export interface SessionData {
  authentication: Authentication | null
}
