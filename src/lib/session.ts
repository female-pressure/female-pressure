import {
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  NextApiHandler,
} from "next"
import { useEffect, useState } from "react"
import Authentication from "@/interfaces/Authentication"

export interface SessionData {
  authentication: Partial<Authentication>
}

export const defaultSession: SessionData = {
  authentication: {
    user: undefined,
    authenticated: false,
  },
}

function useSession(): [SessionData, (data: SessionData) => void] {
  const [data, setData] = useState<SessionData>(defaultSession)

  const setSession = (data: SessionData) => {
    window.sessionStorage.setItem("data", JSON.stringify(data))
    setData(data)
  }

  useEffect(() => {
    const sessionData = window.sessionStorage.getItem("data")
    if (sessionData) {
      setData(JSON.parse(sessionData))
    } else {
      setSession(defaultSession)
    }
  }, [])
  return [data, setSession]
}

export { useSession }
