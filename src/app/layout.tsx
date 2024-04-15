import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core"
import { useState, useEffect } from "react"

import HeaderContainer from "./components/header/HeaderContainer"
//import Footer from "./components/header/Footer";

import localFont from 'next/font/local';
import '@fortawesome/fontawesome-svg-core/styles.css'; // import Font Awesome CSS

config.autoAddCss = false

import "./globals.scss"
import "./page.css"
import "./styles/variable.module.sass"

const gravity = localFont({
  src: [
    {
      path: './fonts/gravity-regular/Gravity-Regular.woff2',
      weight: '400',
      style: 'normal'
    },
    {
      path: './fonts/gravity-bold/Gravity-Bold.woff2',
      weight: '600',
      style: 'bold'
    },
  ],
  display: 'swap'
})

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
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body className={gravity.className}>
        <HeaderContainer />
        <main className="main">{children}</main>
      </body>
    </html>
  )
}
