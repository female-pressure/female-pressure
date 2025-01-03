interface Props {
  children: React.ReactNode
}

export default function MemberLayout({ children }: Props) {
  return <section style={{ maxWidth: "400px" }}>{children}</section>
}
