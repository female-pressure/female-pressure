"use client"

import {
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  NextApiHandler,
} from "next"
import React, { createContext, useCallback, useEffect, useReducer } from "react"
import type { Dispatch, Reducer } from "react"
import type { Action, SessionData } from "@/interfaces/session"
import type User from "@/interfaces/User"

const SessionContext = createContext<{
  session: User | null
  dispatch: Dispatch<User | null>
}>({ session: null, dispatch: (session: User | null) => {} })

const defaultSession: User | null = null

export { defaultSession, SessionContext }
