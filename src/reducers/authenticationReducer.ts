import type { Authentication, Action } from "@/interfaces/Authentication"

function authenticationReducer(
  state: Authentication | null,
  action: Action
): Authentication | null {
  switch (action.type) {
    case "LOGIN": {
      return action.authentication || null
    }
    case "LOGOUT": {
      return null
    }
    default: {
      throw Error(`unknown Action ${action.type}`)
    }
  }
}

export default authenticationReducer
