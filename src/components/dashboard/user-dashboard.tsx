import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { LevelProgress } from "@/components/dashboard/level-progress"
import { RecentActivity } from "@/components/dashboard/recent-activity"

interface UserDashboardProps {
  userName: string
}

export function UserDashboard({ userName }: UserDashboardProps) {
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader userName={userName} />
      <StatsCards />
      <LevelProgress />
      <RecentActivity />
    </div>
  )
}
