"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Settings, ChevronDown } from "lucide-react"
import type { UserType } from "@/types"
import userTypes from "@/data/users"

interface UserSelectorProps {
  selectedUser: UserType
  onUserChange: (user: UserType) => void
}

export default function UserSelector({ selectedUser, onUserChange }: UserSelectorProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
          <Settings className="h-4 w-4" />
          <span>{selectedUser}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {userTypes.map((userType) => (
          <DropdownMenuItem
            key={userType}
            onClick={() => onUserChange(userType)}
            className={selectedUser === userType ? "bg-accent text-accent-foreground" : ""}
          >
            {userType}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
