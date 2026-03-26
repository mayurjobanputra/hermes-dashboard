"use client"

import * as React from "react"
import { Puzzle } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { skillsData, skillCategories } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function getCategoryColor(category: string): string {
  switch (category) {
    case "development":
      return "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 border-blue-500/20"
    case "data-science":
      return "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-500/20"
    case "mlops":
      return "bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border-orange-500/20"
    case "research":
      return "bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border-purple-500/20"
    case "creative":
      return "bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400 border-pink-500/20"
    case "productivity":
      return "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400 border-cyan-500/20"
    default:
      return ""
  }
}

interface Skill {
  id: string
  name: string
  category: string
  description: string
}

function SkillCard({ skill, onClick }: { skill: Skill; onClick: () => void }) {
  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">{skill.name}</CardTitle>
        <Badge
          variant="outline"
          className={cn("w-fit text-xs", getCategoryColor(skill.category))}
        >
          {skill.category}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {skill.description}
        </p>
      </CardContent>
    </Card>
  )
}

export default function SkillsPage() {
  const [category, setCategory] = React.useState("all")
  const [selectedSkill, setSelectedSkill] = React.useState<Skill | null>(null)

  const filteredSkills = skillsData.filter(
    (skill) => category === "all" || skill.category === category
  )

  return (
    <DashboardLayout title="Skills">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Badge variant="secondary" className="w-fit">
            {skillsData.length} skills installed
          </Badge>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              {skillCategories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              onClick={() => setSelectedSkill(skill)}
            />
          ))}
        </div>

        {/* Skill Detail Dialog */}
        <Dialog open={!!selectedSkill} onOpenChange={() => setSelectedSkill(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Puzzle className="h-5 w-5" />
                {selectedSkill?.name}
              </DialogTitle>
              <DialogDescription asChild>
                <div className="space-y-4 pt-2">
                  <Badge
                    variant="outline"
                    className={cn("w-fit text-xs", selectedSkill && getCategoryColor(selectedSkill.category))}
                  >
                    {selectedSkill?.category}
                  </Badge>
                  <p className="text-sm text-foreground">
                    {selectedSkill?.description}
                  </p>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
