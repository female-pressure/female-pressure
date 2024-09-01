"use client"

import type { ReactNode } from "react"
import type { Authentication, Action } from "@/interfaces/Authentication"

import React, { useReducer } from "react"
import {
  AuthenticationContext,
  initAuthentication,
} from "@/context/authentication"
import authenticationReducer from "@/reducers/authenticationReducer"

interface Props {
  children: ReactNode
}

const AuthenticationProvider = ({ children }: Props) => {
  const [authentication, dispatch] = useReducer(
    authenticationReducer,
    null,
    initAuthentication
  )

  return (
    <AuthenticationContext.Provider value={{ authentication, dispatch }}>
      {children}
    </AuthenticationContext.Provider>
  )
}

export default AuthenticationProvider
