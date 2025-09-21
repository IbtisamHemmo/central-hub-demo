import { ShoppingCart, Store, Flower, Database } from "lucide-react"
import type { Application } from "@/types"

export const applications: Application[] = [
  {
    id: 1,
    title: "Marketplace",
    description: "Browse and purchase floral products from verified vendors",
    icon: ShoppingCart,
    category: "Commerce",
    userAccess: ["Marketplace User", "Admin",  "Marketplace & ERP User"],
    url:"https://marketplace-fe.floranow.com/"
  },
  {
    id: 2,
    title: "Vendor Portal",
    description: "Manage your store, products, and customer orders",
    icon: Store,
    category: "Commerce",
    userAccess: ["Vendor", "Admin",  "Floraverse User"],
    url:"https://vp.floranow.com/en"
  },
  {
    id: 3,
    title: "ERP FloraNow",
    description: "Enterprise resource planning and business process management",
    icon: Database,
    category: "Enterprise",
    userAccess: ["ERP User", "Admin",  "Marketplace & ERP User"],
    url:"https://erp.floranow.com"
  },
  {
    id: 4,
    title: "Floral Arrangements",
    description: "Create and manage floral arrangements and designs",
    icon: Flower,
    category: "Design",
    userAccess: ["Floral User", "Admin", "Floraverse User"],
    url:"https://bouquet.floranow.com/en"
  },
]

export default applications
