interface MenuItem {
  id: string
  label: string
  color: string
}

const menuItems: MenuItem[] = [
  { id: "home", label: "", color: "#89C7C6" },
  { id: "search", label: "Search", color: "#409FAD" },
  { id: "projects", label: "Projects", color: "#3BC0A3" },
  { id: "events", label: "Events", color: "#00FE77" },
  { id: "links", label: "Links", color: "#00FFC5" },
  { id: "about", label: "About", color: "#00FFFD" },
  { id: "login", label: "Login", color: "#D8F2F6" },
]

export type { MenuItem }
export { menuItems }
