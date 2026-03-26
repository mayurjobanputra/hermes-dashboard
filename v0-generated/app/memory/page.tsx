"use client"

import { Brain, User } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { memoryData } from "@/lib/mock-data"
import { Empty } from "@/components/ui/empty"

function MemoryPanel({
  title,
  icon: Icon,
  data,
}: {
  title: string
  icon: React.ElementType
  data: {
    content: string[]
    used: number
    limit: number
  } | null
}) {
  if (!data || data.content.length === 0) {
    return (
      <Card className="flex-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Icon className="h-4 w-4" />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Empty>
            <Empty.Icon>
              <Icon className="h-8 w-8" />
            </Empty.Icon>
            <Empty.Title>No memory entries yet</Empty.Title>
            <Empty.Description>
              Memory entries will appear here as the agent learns.
            </Empty.Description>
          </Empty>
        </CardContent>
      </Card>
    )
  }

  const percentage = Math.round((data.used / data.limit) * 100)

  return (
    <Card className="flex-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={percentage} className="h-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">
              {data.used.toLocaleString()} / {data.limit.toLocaleString()} chars
            </span>
            <span>{percentage}% used</span>
          </div>
        </div>

        {/* Memory Entries */}
        <div className="space-y-3">
          {data.content.map((entry, index) => (
            <div
              key={index}
              className="rounded-md border bg-muted/30 p-3 text-sm"
            >
              {entry}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function MemoryPage() {
  return (
    <DashboardLayout title="Memory">
      <div className="flex flex-col gap-6 lg:flex-row">
        <MemoryPanel
          title="Agent Memory"
          icon={Brain}
          data={memoryData.agentMemory}
        />
        <MemoryPanel
          title="User Profile"
          icon={User}
          data={memoryData.userProfile}
        />
      </div>
    </DashboardLayout>
  )
}
