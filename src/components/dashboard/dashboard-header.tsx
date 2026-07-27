import { Trophy, ArrowLeft } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface DashboardHeaderProps {
  userName: string
  avatarUrl?: string
}

export function DashboardHeader({ userName, avatarUrl }: DashboardHeaderProps) {
  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="flex flex-col gap-4">
      <a href="/" className="flex items-center gap-2 w-fit text-sm text-[#1A1614]/60 hover:text-[#1A1614] transition-colors">
        <ArrowLeft className="size-4" />
        <b>Back to Home</b>
      </a>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="size-14 border-2 border-white shadow-sm">
            <AvatarImage src={avatarUrl || "/placeholder.svg"} alt={userName} />
            <AvatarFallback className="bg-[#3E332D] text-white">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-[#1A1614]/60">Welcome back,</p>
            <h1 className="text-2xl font-semibold tracking-tight text-[#1A1614]">{userName}</h1>
          </div>
        </div>
        <Badge className="w-fit gap-1.5 rounded-full border-none bg-[#3E332D] px-4 py-1.5 text-sm text-white hover:bg-[#3E332D]">
          <Trophy className="size-4 text-[#E0A458]" />
          Level 1
        </Badge>
      </div>
    </div>
  )
}