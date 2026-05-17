"use client"
import { signOut } from "@/lib/auth-client"

export default function SignOut() {
  signOut()
  return null
}
