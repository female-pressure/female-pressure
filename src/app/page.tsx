import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import Link from "next/link"
import Image from "next/image"
import "./page.module.css"
import Layout from './layout';


export default function Home() {
  return (
      <section>
        <h1>female pressure</h1>
        <h2>database of people operating in electronic music</h2>
        <Link href="/search">member search</Link>
        <Link href="/explore">intercative map</Link>
      </section>
  )
}
