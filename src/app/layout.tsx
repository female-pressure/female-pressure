import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core"
config.autoAddCss = false
import "./globals.scss"
import "./page.css"
import "./styles/variable.module.sass"

import Header from "./components/header/Header-desktop";
//import Footer from "./components/header/Footer";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "female:pressure",
  description: "",
}

export default function RootLayout({children}: 
  Readonly<{
  children: React.ReactNode
}>) 
{
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header/>
        <main className="main">
        {children}  
        </main>
      </body>
    </html>
  )
}
