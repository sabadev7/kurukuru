import { Award, Crown, Gem, Medal, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface Tier {
  name: string
  level: string
  range: string
  icon: React.ReactNode
  color: string
}

const tiers: Tier[] = [
  { name: "Bronze", level: "Lvl 1", range: "1–4 items", icon: <Medal className="size-5" />, color: "text-[#B87333]" },
  { name: "Silver", level: "Lvl 2", range: "5–10 items", icon: <Shield className="size-5" />, color: "text-[#8C9299]" },
  { name: "Gold", level: "Lvl 3", range: "11–20 items", icon: <Award className="size-5" />, color: "text-[#D4A017]" },
  {
    name: "Platinum",
    level: "Lvl 4",
    range: "21–50 items",
    icon: <Crown className="size-5" />,
    color: "text-[#6E8CA0]",
  },
  { name: "Diamond", level: "Lvl 5", range: "50+ items", icon: <Gem className="size-5" />, color: "text-[#4FB0C6]" },
]

interface LevelProgressProps {
  /** current progress towards next level, 0-100 */
  progress?: number
  itemsToNext?: number
  nextTier?: string
  currentTierName?: string
}

export function LevelProgress({
  progress = 40,
  itemsToNext = 3,
  nextTier = "Silver",
  currentTierName = "Bronze",
}: LevelProgressProps) {
  return (
    <Card className="rounded-3xl border-[#EAE4D8] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-[#1A1614]">Your Sharing Journey</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-[#1A1614]">{currentTierName}</span>
            <span className="text-[#1A1614]/60">{`${itemsToNext} more items to reach ${nextTier}!`}</span>
          </div>
          <Progress
            value={progress}
            className="[&_[data-slot=progress-indicator]]:bg-[#C25934] [&_[data-slot=progress-track]]:h-3 [&_[data-slot=progress-track]]:bg-[#F3EFE7]"
          />
        </div>

        {/* Tier guide */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-[#F7F4EF] p-4 text-center"
            >
              <span className={tier.color}>{tier.icon}</span>
              <p className="text-sm font-semibold text-[#1A1614]">{tier.name}</p>
              <p className="text-xs font-medium text-[#1A1614]/50">{tier.level}</p>
              <p className="text-xs text-[#1A1614]/60">{tier.range}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
