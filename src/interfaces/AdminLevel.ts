export const AdminLevels = ["approval", "admin", "superadmin"] as const

export type AdminLevel = (typeof AdminLevels)[number]
