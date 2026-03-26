"use client"

import * as React from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { sessionsData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function formatTokens(tokens: number): string {
  if (tokens >= 1000) {
    return `${(tokens / 1000).toFixed(1)}k`
  }
  return String(tokens)
}

function getPlatformBadgeClass(platform: string): string {
  switch (platform) {
    case "cli":
      return "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/20"
    case "telegram":
      return "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 border-cyan-500/20"
    case "discord":
      return "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border-indigo-500/20"
    default:
      return ""
  }
}

export default function SessionsPage() {
  const [search, setSearch] = React.useState("")
  const [page, setPage] = React.useState(1)
  const perPage = 50
  const total = 234

  const filteredSessions = sessionsData.filter(
    (session) =>
      (session.title?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      session.model.toLowerCase().includes(search.toLowerCase()) ||
      session.platform.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout title="Sessions">
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Sessions List */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left text-xs text-muted-foreground">
                    <th className="p-4 font-medium">Title</th>
                    <th className="p-4 font-medium">Platform</th>
                    <th className="hidden p-4 font-medium sm:table-cell">Model</th>
                    <th className="hidden p-4 font-medium md:table-cell">Started</th>
                    <th className="p-4 font-medium text-right">Messages</th>
                    <th className="hidden p-4 font-medium text-right lg:table-cell">Tools</th>
                    <th className="hidden p-4 font-medium text-right lg:table-cell">Tokens</th>
                    <th className="hidden p-4 font-medium text-right md:table-cell">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredSessions.map((session) => (
                    <tr
                      key={session.id}
                      className="transition-colors hover:bg-accent/50"
                    >
                      <td className="p-4">
                        <Link
                          href={`/sessions/${session.id}`}
                          className={cn(
                            "font-medium hover:underline",
                            !session.title && "italic text-muted-foreground"
                          )}
                        >
                          {session.title || "Untitled"}
                        </Link>
                      </td>
                      <td className="p-4">
                        <Badge
                          variant="outline"
                          className={cn("text-xs", getPlatformBadgeClass(session.platform))}
                        >
                          {session.platform}
                        </Badge>
                      </td>
                      <td className="hidden p-4 sm:table-cell">
                        <span className="font-mono text-xs text-muted-foreground">
                          {session.model}
                        </span>
                      </td>
                      <td className="hidden p-4 text-sm text-muted-foreground md:table-cell">
                        {session.startTime}
                      </td>
                      <td className="p-4 text-right font-mono text-sm">
                        {session.messageCount}
                      </td>
                      <td className="hidden p-4 text-right font-mono text-sm text-muted-foreground lg:table-cell">
                        {session.toolCallCount}
                      </td>
                      <td className="hidden p-4 text-right font-mono text-xs text-muted-foreground lg:table-cell">
                        {formatTokens(session.tokensInput)} / {formatTokens(session.tokensOutput)}
                      </td>
                      <td className="hidden p-4 text-right font-mono text-sm md:table-cell">
                        ${session.cost.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {(page - 1) * perPage + 1}-{Math.min(page * perPage, total)} of {total}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page * perPage >= total}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
