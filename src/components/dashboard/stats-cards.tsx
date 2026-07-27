import { Gift, HandHeart, ShoppingBag } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatCardProps {
  icon: React.ReactNode
  iconBg: string
  value: string
  label: string
  breakdown?: { label: string; value: number }[]
  helperText?: string
}

function StatCard({ icon, iconBg, value, label, breakdown, helperText }: StatCardProps) {
  return (
    <Card className="rounded-3xl border-[#EAE4D8] bg-white shadow-sm">
      <CardContent className="flex flex-col gap-4 p-6">
        <span className={`flex size-11 items-center justify-center rounded-2xl ${iconBg}`}>{icon}</span>

        <div>
          <p className="text-4xl font-semibold tracking-tight text-[#1A1614]">{value}</p>
          <p className="mt-1 text-sm font-medium text-[#1A1614]/60">{label}</p>
        </div>

        {breakdown && (
          <div className="flex flex-wrap gap-2 border-t border-[#F0EBE1] pt-4">
            {breakdown.map((item) => (
              <span
                key={item.label}
                className="rounded-full bg-[#F3EFE7] px-2.5 py-1 text-xs font-medium text-[#1A1614]/70"
              >
                {item.label}: {item.value}
              </span>
            ))}
          </div>
        )}

        {helperText && <p className="border-t border-[#F0EBE1] pt-4 text-xs text-[#1A1614]/60">{helperText}</p>}
      </CardContent>
    </Card>
  )
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        icon={<Gift className="size-5 text-[#C25934]" />}
        iconBg="bg-[#F6E4DC]"
        value="00"
        label="Items Donated"
        breakdown={[
          { label: "Academic", value: 0 },
          { label: "Entertainment", value: 0 },
          { label: "Others", value: 0 },
        ]}
      />
      <StatCard
        icon={<ShoppingBag className="size-5 text-[#5B7A5B]" />}
        iconBg="bg-[#E4EBE4]"
        value="00"
        label="Items Claimed"
        breakdown={[
          { label: "Academic", value: 0 },
          { label: "Entertainment", value: 0 },
        ]}
      />
      <StatCard
        icon={<HandHeart className="size-5 text-[#3E7C78]" />}
        iconBg="bg-[#E2EAE9]"
        value="0"
        label="Community Pledge Impact"
        helperText="Total community members you've helped so far."
      />
    </div>
  )
}
