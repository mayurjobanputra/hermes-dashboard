"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { environmentData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function redactValue(value: string | null): string {
  if (!value) return ""
  const prefix = value.substring(0, 4)
  return `${prefix}${"*".repeat(8)}`
}

export default function EnvironmentPage() {
  return (
    <DashboardLayout title="Environment">
      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {environmentData.map((env) => (
              <div
                key={env.key}
                className="flex items-center justify-between p-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full",
                      env.isSet ? "bg-green-500" : "bg-muted-foreground/40"
                    )}
                  />
                  <span className="font-mono text-sm">{env.key}</span>
                </div>
                <div>
                  {env.isSet ? (
                    <span className="font-mono text-sm text-muted-foreground">
                      {redactValue(env.value)}
                    </span>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="text-xs text-muted-foreground"
                    >
                      not set
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
