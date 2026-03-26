"use client"

import { User } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { soulData } from "@/lib/mock-data"
import { Empty } from "@/components/ui/empty"

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n")
  
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      {lines.map((line, index) => {
        // Skip empty lines
        if (line.trim() === "") {
          return <br key={index} />
        }
        
        // H1
        if (line.startsWith("# ")) {
          return (
            <h1 key={index} className="text-xl font-bold mt-0 mb-4">
              {line.replace(/^#\s*/, "")}
            </h1>
          )
        }
        
        // H2
        if (line.startsWith("## ")) {
          return (
            <h2 key={index} className="text-lg font-semibold mt-6 mb-2">
              {line.replace(/^##\s*/, "")}
            </h2>
          )
        }
        
        // H3
        if (line.startsWith("### ")) {
          return (
            <h3 key={index} className="text-base font-medium mt-4 mb-1">
              {line.replace(/^###\s*/, "")}
            </h3>
          )
        }
        
        // Bullet list
        if (line.startsWith("- ")) {
          const content = line.replace(/^-\s*/, "")
          // Handle bold text
          const parts = content.split(/(\*\*[^*]+\*\*)/)
          return (
            <li key={index} className="ml-4 text-sm">
              {parts.map((part, i) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={i}>{part.slice(2, -2)}</strong>
                  )
                }
                return part
              })}
            </li>
          )
        }
        
        // Numbered list
        if (line.match(/^\d+\.\s/)) {
          const content = line.replace(/^\d+\.\s*/, "")
          const parts = content.split(/(\*\*[^*]+\*\*)/)
          return (
            <li key={index} className="ml-4 text-sm list-decimal">
              {parts.map((part, i) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={i}>{part.slice(2, -2)}</strong>
                  )
                }
                return part
              })}
            </li>
          )
        }
        
        // Regular paragraph
        return (
          <p key={index} className="text-sm">
            {line}
          </p>
        )
      })}
    </div>
  )
}

export default function SoulPage() {
  if (!soulData.exists) {
    return (
      <DashboardLayout title="Soul">
        <Card>
          <CardContent className="py-12">
            <Empty>
              <Empty.Icon>
                <User className="h-8 w-8" />
              </Empty.Icon>
              <Empty.Title>No persona file configured</Empty.Title>
              <Empty.Description>
                Create a SOUL.md file to define the agent&apos;s persona.
              </Empty.Description>
            </Empty>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Soul">
      <Card>
        <CardHeader>
          <CardTitle>Agent Persona</CardTitle>
          <CardDescription className="font-mono text-xs">
            {soulData.filePath}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MarkdownContent content={soulData.content} />
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
