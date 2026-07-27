import { ArrowDownLeft, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Activity {
  type: "donated" | "claimed"
  item: string
  time: string
}

const activities: Activity[] = [
  { type: "claimed", item: "Desk Lamp", time: "2 days ago" },
  { type: "donated", item: "Stack of Books", time: "1 week ago" },
  { type: "claimed", item: "Coffee Mug Set", time: "2 weeks ago" },
  { type: "donated", item: "Study Desk", time: "3 weeks ago" },
]

export function RecentActivity() {
  return (
    <Card className="rounded-3xl border-[#EAE4D8] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-[#1A1614]">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y divide-[#F0EBE1]">
          {activities.map((activity, index) => {
            const isDonation = activity.type === "donated"
            return (
              <li key={index} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex size-9 items-center justify-center rounded-full ${
                      isDonation ? "bg-[#F6E4DC] text-[#C25934]" : "bg-[#F3EFE7] text-[#1A1614]/70"
                    }`}
                  >
                    {isDonation ? <ArrowUpRight className="size-4" /> : <ArrowDownLeft className="size-4" />}
                  </span>
                  <p className="text-sm font-medium text-[#1A1614]">
                    <span className={isDonation ? "text-[#C25934]" : "text-[#1A1614]/70"}>
                      {isDonation ? "Donated" : "Claimed"}:
                    </span>{" "}
                    {activity.item}
                  </p>
                </div>
                <span className="text-xs text-[#1A1614]/50">{activity.time}</span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
