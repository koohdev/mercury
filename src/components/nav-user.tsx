"use client"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { EllipsisVerticalIcon, CircleUserRoundIcon, BellIcon, LogOutIcon, ShieldIcon } from "lucide-react"
import { logout } from "@/lib/actions/auth"
import { useTheme } from "next-themes"
import { usePrivacy } from "@/context/PrivacyContext"
import Link from "next/link"

export function NavUser({
  user,
}: {
  user: any
}) {
  const { isMobile } = useSidebar()
  const { theme, setTheme } = useTheme()
  const email = user?.email || ""
  const name =
    user?.legal_full_name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    (user?.email === "johnangelguevarra.6@gmail.com" ? "John Angel Guevarra" : (email.split("@")[0] || "User"))

  const getInitials = (nameStr: string) => {
    const parts = nameStr.trim().split(/\s+/)
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    }
    return nameStr.slice(0, 2).toUpperCase()
  }

  const initials = getInitials(name)

  const { isPrivacyMode, togglePrivacyMode, maskName, maskEmail, maskInitials } = usePrivacy()
  const displayName = maskName(name)
  const displayEmail = maskEmail(email)
  const displayInitials = maskInitials(initials)

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg grayscale">
                <AvatarFallback className="rounded-lg bg-surface-3 text-ink-muted">{displayInitials}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{displayName}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {displayEmail}
                </span>
              </div>
              <EllipsisVerticalIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg bg-surface-3 text-ink-muted">{displayInitials}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{displayName}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {displayEmail}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2 cursor-pointer w-full">
                  <CircleUserRoundIcon className="size-4" />
                  Account
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={togglePrivacyMode} className="cursor-pointer flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldIcon className={`size-4 ${isPrivacyMode ? "text-amber-400" : ""}`} />
                  <span>Privacy Mode</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${isPrivacyMode ? "bg-amber-500/20 text-amber-400 font-bold" : "bg-surface-3 text-ink-subtle"}`}>
                  {isPrivacyMode ? "ON (*)" : "OFF"}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BellIcon className="size-4" />
                Notifications
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                  <path d="M12 3l0 18" />
                  <path d="M12 9l4.65 -4.65" />
                  <path d="M12 14.3l7.37 -7.37" />
                  <path d="M12 19.6l8.85 -8.85" />
                </svg>
                Toggle theme
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <form action={logout} className="w-full">
                <button type="submit" className="flex w-full items-center gap-2 text-left cursor-pointer text-red-400 focus:text-red-400">
                  <LogOutIcon className="size-4" />
                  Log out
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
