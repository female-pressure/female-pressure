import Spinner from "@/components/shared/Spinner"

export default function Loading() {
  return (
    <div
      style={{ display: "flex", justifyContent: "center", paddingTop: "2rem" }}
    >
      <Spinner />
    </div>
  )
}
