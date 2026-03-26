"use client"

import * as React from "react"
import { Code2 } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { configData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type ConfigValue = string | number | boolean | string[] | Record<string, unknown>

function BooleanBadge({ value }: { value: boolean }) {
  return (
    <Badge
      variant={value ? "default" : "secondary"}
      className={cn(
        value 
          ? "bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border-green-500/20" 
          : "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border-red-500/20"
      )}
    >
      {value ? "enabled" : "disabled"}
    </Badge>
  )
}

function ArrayBadges({ values }: { values: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {values.map((value, index) => (
        <Badge key={index} variant="outline" className="font-mono text-xs">
          {value}
        </Badge>
      ))}
    </div>
  )
}

function ConfigValue({ value }: { value: ConfigValue }) {
  if (typeof value === "boolean") {
    return <BooleanBadge value={value} />
  }
  if (Array.isArray(value)) {
    return <ArrayBadges values={value} />
  }
  if (typeof value === "object" && value !== null) {
    return (
      <div className="space-y-2 rounded-md border bg-muted/30 p-3">
        {Object.entries(value).map(([key, val]) => (
          <div key={key} className="flex flex-wrap items-start gap-2">
            <span className="text-sm text-muted-foreground">{key}:</span>
            <ConfigValue value={val as ConfigValue} />
          </div>
        ))}
      </div>
    )
  }
  return <span className="font-mono text-sm">{String(value)}</span>
}

function toYaml(obj: Record<string, unknown>, indent = 0): string {
  const spaces = "  ".repeat(indent)
  let yaml = ""
  
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      yaml += `${spaces}${key}:\n`
      yaml += toYaml(value as Record<string, unknown>, indent + 1)
    } else if (Array.isArray(value)) {
      yaml += `${spaces}${key}:\n`
      value.forEach((item) => {
        yaml += `${spaces}  - ${item}\n`
      })
    } else if (typeof value === "string") {
      yaml += `${spaces}${key}: "${value}"\n`
    } else {
      yaml += `${spaces}${key}: ${value}\n`
    }
  }
  
  return yaml
}

function ConfigSection({
  title,
  data,
}: {
  title: string
  data: Record<string, unknown>
}) {
  const [showYaml, setShowYaml] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardAction>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowYaml(!showYaml)}
            className="h-7 gap-1.5 text-xs"
          >
            <Code2 className="h-3 w-3" />
            {showYaml ? "View Config" : "View YAML"}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {showYaml ? (
          <pre className="overflow-x-auto rounded-md bg-muted/50 p-4 font-mono text-xs">
            {toYaml(data)}
          </pre>
        ) : (
          <div className="space-y-3">
            {Object.entries(data).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-4"
              >
                <span className="min-w-40 text-sm text-muted-foreground">
                  {key}
                </span>
                <ConfigValue value={value as ConfigValue} />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function ConfigPage() {
  const sections = [
    { title: "Model Configuration", data: configData.model },
    { title: "Terminal", data: configData.terminal },
    { title: "Compression", data: configData.compression },
    { title: "Memory", data: configData.memory },
    { title: "Agent Behavior", data: configData.agent_behavior },
    { title: "Platform Toolsets", data: configData.platform_toolsets },
    { title: "Session Reset", data: configData.session_reset },
    { title: "Streaming", data: configData.streaming },
    { title: "MCP Servers", data: configData.mcp_servers },
    { title: "Browser", data: configData.browser },
    { title: "Security", data: configData.security },
  ]

  return (
    <DashboardLayout title="Config">
      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <ConfigSection
            key={section.title}
            title={section.title}
            data={section.data}
          />
        ))}
      </div>
    </DashboardLayout>
  )
}
