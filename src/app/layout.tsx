import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core"
config.autoAddCss = false
import { useState, useEffect } from "react"
import "./globals.scss"
import "./page.css"
import "./styles/variable.module.sass"

import HeaderContainer from "./components/header/HeaderContainer"
import Footer from "./components/footer/Footer";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "female:pressure",
  description: "",
}

const links = [{}]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <HeaderContainer />
        <main className="main">{children}</main>
        <Footer/>
      </body>
    </html>
  )
}
