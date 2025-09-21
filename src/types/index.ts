import type { LucideIcon } from "lucide-react"

export interface Application {
  id: number
  title: string
  description: string
  icon: LucideIcon
  category: string
  userAccess: UserType[]
  url: string
}

export type UserType = "Admin" | "Marketplace User" | "Vendor" | "Floral User" | "ERP User" | "Floraverse User" | "Marketplace & ERP User"
