import type { Metadata, Viewport } from "next"
import { SessionProvider } from "next-auth/react"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core"

import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"

import localFont from "next/font/local"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS

config.autoAddCss = false

import "./globals.scss"
import "./page.css"
import "./styles/variable.module.sass"
import { userInfo } from "os"

const gravity = localFont({
  src: [
    {
      path: "./fonts/gravity-regular/Gravity-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/gravity-bold/Gravity-Bold.woff2",
      weight: "600",
      style: "bold",
    },
  ],
  display: "swap",
})

export const metadata: Metadata = {
  title: "female:pressure",
  description: "",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <SessionProvider>
      <html lang="en">
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <body className={gravity.className}>
          <Header />
          <main className="main">
            {children}
            <Footer />
          </main>
        </body>
      </html>
    </SessionProvider>
  )
}
