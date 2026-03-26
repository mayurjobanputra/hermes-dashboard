"use client"

import Link from "next/link"
import {
  Cpu,
  MessageSquare,
  Brain,
  User,
  Puzzle,
  Clock,
  Terminal,
  Folder,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { overviewData, recentSessions } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function StatCard({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: React.ElementType
  children: React.ReactNode
}) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

export default function OverviewPage() {
  const memoryPercent = Math.round(
    (overviewData.memory.used / overviewData.memory.limit) * 100
  )
  const userProfilePercent = Math.round(
    (overviewData.userProfile.used / overviewData.userProfile.limit) * 100
  )

  return (
    <DashboardLayout title="Overview">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Model Card */}
          <StatCard title="Model" icon={Cpu}>
            <div className="space-y-1">
              <p className="font-mono text-lg font-semibold">
                {overviewData.model.name}
              </p>
              <Badge variant="secondary">{overviewData.model.provider}</Badge>
            </div>
          </StatCard>

          {/* Sessions Card */}
          <StatCard title="Sessions" icon={MessageSquare}>
            <div className="space-y-1">
              <p className="text-2xl font-bold">{overviewData.sessions.total}</p>
              <p className="text-sm text-muted-foreground">
                {overviewData.sessions.active} active
              </p>
            </div>
          </StatCard>

          {/* Memory Card */}
          <StatCard title="Memory" icon={Brain}>
            <div className="space-y-2">
              <Progress value={memoryPercent} className="h-2" />
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm">
                  {overviewData.memory.used.toLocaleString()} /{" "}
                  {overviewData.memory.limit.toLocaleString()} chars
                </p>
                <span className="text-sm text-muted-foreground">
                  {memoryPercent}% used
                </span>
              </div>
            </div>
          </StatCard>

          {/* User Profile Card */}
          <StatCard title="User Profile" icon={User}>
            <div className="space-y-2">
              <Progress value={userProfilePercent} className="h-2" />
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm">
                  {overviewData.userProfile.used.toLocaleString()} /{" "}
                  {overviewData.userProfile.limit.toLocaleString()} chars
                </p>
                <span className="text-sm text-muted-foreground">
                  {userProfilePercent}% used
                </span>
              </div>
            </div>
          </StatCard>

          {/* Skills Card */}
          <StatCard title="Skills" icon={Puzzle}>
            <div className="space-y-1">
              <p className="text-2xl font-bold">
                {overviewData.skills.count} installed
              </p>
              <p className="text-sm text-muted-foreground">
                {overviewData.skills.categories} categories
              </p>
            </div>
          </StatCard>

          {/* Cron Jobs Card */}
          <StatCard title="Cron Jobs" icon={Clock}>
            <div className="space-y-1">
              <p className="text-2xl font-bold">
                {overviewData.cronJobs.scheduled} scheduled
              </p>
              <p className="text-sm text-muted-foreground">
                {overviewData.cronJobs.paused} paused
              </p>
            </div>
          </StatCard>

          {/* Terminal Card */}
          <StatCard title="Terminal" icon={Terminal}>
            <div className="space-y-1">
              <Badge variant="secondary">{overviewData.terminal.type}</Badge>
              <p className="text-sm text-muted-foreground">
                timeout: {overviewData.terminal.timeout}s
              </p>
            </div>
          </StatCard>

          {/* Data Files Card */}
          <StatCard title="Data Files" icon={Folder}>
            <div className="flex flex-wrap gap-2">
              {Object.entries(overviewData.dataFiles).map(([file, exists]) => (
                <div
                  key={file}
                  className="flex items-center gap-1 text-xs"
                >
                  {exists ? (
                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                  ) : (
                    <XCircle className="h-3 w-3 text-red-500" />
                  )}
                  <span className={cn("font-mono", !exists && "text-muted-foreground")}>
                    {file}
                  </span>
                </div>
              ))}
            </div>
          </StatCard>
        </div>

        {/* Recent Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <Link
                  key={session.id}
                  href={`/sessions/${session.id}`}
                  className="flex items-center justify-between rounded-md border p-3 transition-colors hover:bg-accent"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p
                        className={cn(
                          "font-medium",
                          session.title === "Untitled" && "text-muted-foreground italic"
                        )}
                      >
                        {session.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {session.model}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Badge variant="outline" className="text-xs">
                      {session.platform}
                    </Badge>
                    <span>{session.messageCount} msgs</span>
                    <span className="hidden sm:inline">{session.timeAgo}</span>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
