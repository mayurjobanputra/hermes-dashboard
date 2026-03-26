"use client"

import { Clock } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cronJobsData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Empty } from "@/components/ui/empty"

function getStateBadgeStyles(state: string): string {
  switch (state) {
    case "scheduled":
      return "bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border-green-500/20"
    case "paused":
      return "bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border-yellow-500/20"
    case "completed":
      return "bg-muted text-muted-foreground border-muted"
    case "running":
      return "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/20 animate-pulse"
    default:
      return ""
  }
}

export default function CronJobsPage() {
  if (cronJobsData.length === 0) {
    return (
      <DashboardLayout title="Cron Jobs">
        <Card>
          <CardContent className="py-12">
            <Empty>
              <Empty.Icon>
                <Clock className="h-8 w-8" />
              </Empty.Icon>
              <Empty.Title>No cron jobs configured</Empty.Title>
              <Empty.Description>
                Create scheduled jobs to automate agent tasks.
              </Empty.Description>
            </Empty>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Cron Jobs">
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Schedule</th>
                  <th className="hidden p-4 font-medium sm:table-cell">Next Run</th>
                  <th className="p-4 font-medium">State</th>
                  <th className="hidden p-4 font-medium md:table-cell">Target</th>
                  <th className="hidden p-4 font-medium lg:table-cell">Model Override</th>
                  <th className="hidden p-4 font-medium xl:table-cell">Skills</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {cronJobsData.map((job) => (
                  <tr
                    key={job.id}
                    className={cn(
                      "transition-colors",
                      job.state === "paused" && "bg-muted/30"
                    )}
                  >
                    <td className="p-4 font-medium">{job.name}</td>
                    <td className="p-4">
                      <code className="rounded bg-muted px-2 py-1 font-mono text-xs">
                        {job.schedule}
                      </code>
                    </td>
                    <td className="hidden p-4 text-sm text-muted-foreground sm:table-cell">
                      {job.nextRun}
                    </td>
                    <td className="p-4">
                      <Badge
                        variant="outline"
                        className={cn("text-xs", getStateBadgeStyles(job.state))}
                      >
                        {job.state}
                      </Badge>
                    </td>
                    <td className="hidden p-4 md:table-cell">
                      <Badge variant="secondary" className="text-xs">
                        {job.deliveryTarget}
                      </Badge>
                    </td>
                    <td className="hidden p-4 lg:table-cell">
                      {job.modelOverride ? (
                        <span className="font-mono text-xs text-muted-foreground">
                          {job.modelOverride}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="hidden p-4 xl:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {job.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-xs font-mono"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
