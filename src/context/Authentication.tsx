import React from "react"
import Authentication from "@/interfaces/Authentication"

export const AuthenticationContext = React.createContext<{
  authentication: []
  dispatch: React.Dispatch<Authentication>
} | null>(null)
