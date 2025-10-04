import React from "react"

import ScrollToTopOnMount from "../../components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "admin",
  description: "admin interface",
})
const Admin: React.FC = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin interface</h1>
      <p>this is just a dummy page to avoid TS complaints.</p>
    </>
  )
}

export default Admin
