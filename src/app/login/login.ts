import { NextApiRequest, NextApiResponse } from "next"
import { login } from "@/db/models/authModel"

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { email, password } = req.body
    const user = await login(email, password)

    if (user) {
      res.status(200).json({ user })
    } else {
      res.status(401).json({ error: "User not found" })
    }
  } catch (error) {
    res.status(500).json({ error: "Something went wrong." })
  }
}
