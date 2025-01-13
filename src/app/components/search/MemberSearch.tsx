"use client"

import type { Member, PageSize } from "@/interfaces/models/search"

import { useEffect, useState } from "react"
// import { useParams } from "next/navigation"

import FormError from "../form/FormError"
import SearchHeader from "./SearchHeader"
import SearchResultList from "./SearchResultList"
import Pager from "./Pager"

const DEFAULT_PAGE_SIZE = 10

const MemberSearch = () => {
  //  const params = useParams()

  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [term, setTerm] = useState("")
  const [results, setResults] = useState<Member[]>([])
  const [total, setTotal] = useState(0)
  const [errors, setErrors] = useState([])

  const pages = pageSize > 0 ? Math.ceil(total / pageSize) : 0

  async function search(term: string) {
    const url = "/api/member-search"
    let response
    try {
      response = await fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ term }),
      })
    } catch (e: unknown) {
      // eslint-disable-next-line no-console
      console.error(e)
      return
    }

    const result = await response.json()
    if (!response.ok) {
      setErrors(result.errors)
    }

    setTotal(result.total)
    setResults(result.results)
  }

  useEffect(() => {
    search(term)
  }, [term])

  return (
    <div>
      <SearchHeader
        term={term}
        setTerm={setTerm}
        pageSize={pageSize}
        setPageSize={setPageSize}
      />
      <FormError errors={errors} />
      <SearchResultList results={results} term={term} total={total} />
      {pages > 1 ? (
        <Pager
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      ) : undefined}
    </div>
  )
}
export default MemberSearch
