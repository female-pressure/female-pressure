// NOTE: Whenever you add or remove menu items here, make sure to update
//       $columns in styles/variables.module.scss to keep .main and
//       FlashMessage alignment correct.

interface MenuItem {
  id: string
  label: string
  path: string
  color: string
}

const getMenuItems = (forMobile: boolean): MenuItem[] => [
  {
    id: forMobile ? "home-mobile" : "home",
    label: forMobile ? "home" : "",
    path: "home",
    color: forMobile ? "#077377" : "#89C7C6",
  },
  { id: "search", label: "search", path: "search", color: "#409FAD" },
  {
    id: "interactive-globe",
    label: "globe",
    path: "interactive-globe",
    color: "#3BC0A3",
  },
  { id: "projects", label: "projects", path: "projects", color: "#4BE18D" },
  { id: "events", label: "events", path: "events", color: "#00FE77" },
  // { id: "merch", label: "merch", path: "merch", color: "#ADFF29" },
  { id: "links", label: "links", path: "links", color: "#00FFC5" },
  { id: "about", label: "about", path: "about", color: "#00FFFD" },
  { id: "login", label: "login", path: "login", color: "#D8F2F6" },
]

export type { MenuItem }
export { getMenuItems }
