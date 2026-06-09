"use client"

import React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Eye, ArrowUpDown, Filter } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const mockHistory = [
  {
    id: "1",
    date: "2026-06-09",
    tool: "Jira Analyzer",
    input: "PROJ-123: User should be able to reset password...",
    status: "success",
  },
  {
    id: "2",
    date: "2026-06-08",
    tool: "Test Case Generator",
    input: "As a user, I want to export reports so that...",
    status: "success",
  },
  {
    id: "3",
    date: "2026-06-07",
    tool: "Risk Analyzer",
    input: "PROJ-456: Implement payment gateway integ...",
    status: "error",
  },
]

export default function History() {
  const [search, setSearch] = React.useState("")
  const [filter, setFilter] = React.useState("all")

  const filtered = mockHistory.filter((item) => {
    const matchesSearch =
      item.input.toLowerCase().includes(search.toLowerCase()) ||
      item.tool.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === "all" || item.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">History</h1>
        <p className="mt-1 text-muted-foreground">View all your past QA executions.</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search executions..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[140px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="error">Error</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Executions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            <div className="grid grid-cols-[140px_1fr_1fr_100px_100px] gap-4 px-6 py-3 text-xs font-medium text-muted-foreground">
              <div className="flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></div>
              <div>Tool</div>
              <div>Input</div>
              <div>Status</div>
              <div className="text-right">Action</div>
            </div>

            {filtered.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[140px_1fr_1fr_100px_100px] gap-4 px-6 py-4 text-sm items-center"
              >
                <span className="text-muted-foreground">{item.date}</span>
                <span className="font-medium">{item.tool}</span>
                <span className="truncate text-muted-foreground">{item.input}</span>
                <Badge variant={item.status === "success" ? "default" : "destructive"}>
                  {item.status}
                </Badge>
                <div className="text-right">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-1" /> View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
