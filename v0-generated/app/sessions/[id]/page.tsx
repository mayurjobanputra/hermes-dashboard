"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ChevronDown, ChevronUp, Wrench } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sessionDetailData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "system" | "user" | "assistant" | "tool"
  content: string
  timestamp: string
  toolName?: string
}

function MessageBubble({ message }: { message: Message }) {
  const [isExpanded, setIsExpanded] = React.useState(message.role !== "system")

  const borderColors = {
    system: "border-l-muted-foreground/50",
    user: "border-l-primary",
    assistant: "border-l-green-500",
    tool: "border-l-amber-500",
  }

  const bgColors = {
    system: "bg-muted/30",
    user: "bg-background",
    assistant: "bg-background",
    tool: "bg-amber-500/5",
  }

  if (message.role === "system") {
    return (
      <div className={cn("rounded-md border-l-2 p-3", borderColors.system, bgColors.system)}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex w-full items-center gap-2 text-left"
        >
          <span className="text-xs font-medium uppercase text-muted-foreground">
            System
          </span>
          <span className="text-xs text-muted-foreground">{message.timestamp}</span>
          {isExpanded ? (
            <ChevronUp className="ml-auto h-3 w-3 text-muted-foreground" />
          ) : (
            <ChevronDown className="ml-auto h-3 w-3 text-muted-foreground" />
          )}
        </button>
        {isExpanded && (
          <p className="mt-2 text-sm italic text-muted-foreground">
            {message.content}
          </p>
        )}
      </div>
    )
  }

  if (message.role === "tool") {
    const [isToolExpanded, setIsToolExpanded] = React.useState(false)
    return (
      <div className={cn("rounded-md border-l-2 p-3", borderColors.tool, bgColors.tool)}>
        <button
          onClick={() => setIsToolExpanded(!isToolExpanded)}
          className="flex w-full items-center gap-2 text-left"
        >
          <Wrench className="h-3 w-3 text-amber-600 dark:text-amber-400" />
          <Badge variant="outline" className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
            {message.toolName}
          </Badge>
          <span className="text-xs text-muted-foreground">{message.timestamp}</span>
          {isToolExpanded ? (
            <ChevronUp className="ml-auto h-3 w-3 text-muted-foreground" />
          ) : (
            <ChevronDown className="ml-auto h-3 w-3 text-muted-foreground" />
          )}
        </button>
        {isToolExpanded && (
          <pre className="mt-2 overflow-x-auto rounded bg-muted/50 p-2 font-mono text-xs">
            {message.content}
          </pre>
        )}
      </div>
    )
  }

  return (
    <div className={cn("rounded-md border-l-2 p-4", borderColors[message.role], bgColors[message.role])}>
      <div className="mb-2 flex items-center gap-2">
        <span className="text-xs font-medium uppercase text-muted-foreground">
          {message.role}
        </span>
        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
      </div>
      <div className="prose prose-sm dark:prose-invert max-w-none">
        {message.content.split("\n").map((line, i) => {
          if (line.startsWith("```")) {
            return null
          }
          if (line.startsWith("##")) {
            return (
              <h3 key={i} className="mt-4 mb-2 text-sm font-semibold">
                {line.replace(/^#+\s*/, "")}
              </h3>
            )
          }
          if (line.startsWith("-") || line.startsWith("*")) {
            return (
              <li key={i} className="ml-4 text-sm">
                {line.replace(/^[-*]\s*/, "")}
              </li>
            )
          }
          if (line.match(/^\d+\./)) {
            return (
              <li key={i} className="ml-4 text-sm list-decimal">
                {line.replace(/^\d+\.\s*/, "")}
              </li>
            )
          }
          if (line.trim() === "") {
            return <br key={i} />
          }
          return (
            <p key={i} className="text-sm">
              {line}
            </p>
          )
        })}
      </div>
    </div>
  )
}

export default function SessionDetailPage() {
  const session = sessionDetailData

  return (
    <DashboardLayout title="Session Detail">
      <div className="space-y-6">
        {/* Back Link */}
        <Link
          href="/sessions"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Sessions / {session.title}
        </Link>

        {/* Session Metadata */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Model: </span>
                <span className="font-mono">{session.model}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Platform: </span>
                <Badge variant="outline" className="text-xs">
                  {session.platform}
                </Badge>
              </div>
              <div>
                <span className="text-muted-foreground">Started: </span>
                <span>{session.startedAt}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Duration: </span>
                <span>{session.duration}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Messages: </span>
                <span>{session.totalMessages}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Tokens: </span>
                <span className="font-mono">{session.totalTokens.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Cost: </span>
                <span className="font-mono">${session.cost.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Message Thread */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Message Thread</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {session.messages.map((message) => (
                <MessageBubble key={message.id} message={message as Message} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
