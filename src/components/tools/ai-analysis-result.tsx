"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  Copy,
  Check,
  Download,
  AlertTriangle,
  ListChecks,
  FileText,
  ShieldAlert,
  Clock,
  Lightbulb,
  FileJson,
  FileDown,
} from "lucide-react"

interface AnalysisData {
  title?: string
  summary?: string[]
  requirementGaps?: string[]
  missingAcceptanceCriteria?: { id: string; description: string }[]
  risks?: string[]
  timestamp?: string
  [key: string]: unknown
}

function isAnalysisData(data: unknown): data is AnalysisData {
  return typeof data === "object" && data !== null
}

export function AIAnalysisResult({ data }: { data: unknown }) {
  if (!isAnalysisData(data)) {
    return null
  }

  const {
    title,
    summary,
    requirementGaps,
    missingAcceptanceCriteria,
    risks,
    timestamp,
    ...rest
  } = data

  const stats = [
    { label: "Summary", count: summary?.length ?? 0 },
    { label: "Gaps", count: requirementGaps?.length ?? 0 },
    { label: "Missing AC", count: missingAcceptanceCriteria?.length ?? 0 },
    { label: "Risks", count: risks?.length ?? 0 },
  ]

  const hasContent =
    summary?.length || requirementGaps?.length || missingAcceptanceCriteria?.length || risks?.length

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        {title && (
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
              <Badge variant="default" className="bg-primary/10 text-primary hover:bg-primary/20">
                AI Analyzed
              </Badge>
            </div>
            {timestamp && (
              <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {new Date(timestamp).toLocaleString()}
              </div>
            )}
          </div>
        )}

        {summary && summary.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-primary" />
                Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {summary.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {requirementGaps && requirementGaps.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                Requirement Gaps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {requirementGaps.map((gap, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/50 px-4 py-3 text-sm dark:border-amber-900/50 dark:bg-amber-950/20">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {missingAcceptanceCriteria && missingAcceptanceCriteria.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ListChecks className="h-4 w-4 text-primary" />
                Missing Acceptance Criteria
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {missingAcceptanceCriteria.map((ac, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <Badge variant="outline" className="mb-2 border-primary/30 text-primary text-xs">
                      {ac.id || `AC${String(i + 1).padStart(2, "0")}`}
                    </Badge>
                    <p className="text-sm leading-relaxed">{ac.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {risks && risks.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldAlert className="h-4 w-4 text-red-500" />
                Risks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {risks.map((risk, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50/50 px-4 py-3 text-sm dark:border-red-900/50 dark:bg-red-950/20">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {renderAdditionalSections(rest)}
      </div>

      <div className="space-y-6">
        <div className="lg:sticky lg:top-6 space-y-6">
          <ExportCard data={data} />
          <StatsCard stats={stats} />
        </div>
      </div>
    </div>
  )
}

function StatsCard({ stats }: { stats: { label: string; count: number }[] }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-primary">{stat.count}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ExportCard({ data }: { data: unknown }) {
  const [copiedFormat, setCopiedFormat] = React.useState<string | null>(null)

  async function copy(format: "json" | "markdown" | "text") {
    const content = format === "json"
      ? JSON.stringify(data, null, 2)
      : format === "markdown"
        ? toMarkdown(data)
        : toPlainText(data)
    await navigator.clipboard.writeText(content)
    setCopiedFormat(format)
    setTimeout(() => setCopiedFormat(null), 2000)
  }

  function download(format: "json" | "md") {
    const content = format === "json" ? JSON.stringify(data, null, 2) : toMarkdown(data)
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = window.document.createElement("a")
    a.href = url
    a.download = `analysis-result.${format}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Export</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => copy("json")}>
            {copiedFormat === "json" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            JSON
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => copy("markdown")}>
            {copiedFormat === "markdown" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            MD
          </Button>
          <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => copy("text")}>
            {copiedFormat === "text" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Text
          </Button>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => download("json")}>
            <FileJson className="h-3.5 w-3.5 mr-1" /> .json
          </Button>
          <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => download("md")}>
            <FileDown className="h-3.5 w-3.5 mr-1" /> .md
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function toMarkdown(data: unknown): string {
  if (!isAnalysisData(data)) return ""
  const lines: string[] = []
  if (data.title) lines.push(`# ${data.title}\n`)
  if (data.summary?.length) {
    lines.push("## Summary\n")
    data.summary.forEach((s) => lines.push(`- ${s}`))
    lines.push("")
  }
  if (data.requirementGaps?.length) {
    lines.push("## Requirement Gaps\n")
    data.requirementGaps.forEach((g) => lines.push(`- ⚠ ${g}`))
    lines.push("")
  }
  if (data.missingAcceptanceCriteria?.length) {
    lines.push("## Missing Acceptance Criteria\n")
    data.missingAcceptanceCriteria.forEach((ac) =>
      lines.push(`- **${ac.id}**: ${ac.description}`)
    )
    lines.push("")
  }
  if (data.risks?.length) {
    lines.push("## Risks\n")
    data.risks.forEach((r) => lines.push(`- 🚨 ${r}`))
    lines.push("")
  }
  return lines.join("\n")
}

function toPlainText(data: unknown): string {
  if (!isAnalysisData(data)) return ""
  const lines: string[] = []
  if (data.title) lines.push(data.title, "")
  if (data.summary?.length) {
    lines.push("SUMMARY:")
    data.summary.forEach((s) => lines.push(`  - ${s}`))
    lines.push("")
  }
  if (data.requirementGaps?.length) {
    lines.push("REQUIREMENT GAPS:")
    data.requirementGaps.forEach((g) => lines.push(`  - ${g}`))
    lines.push("")
  }
  if (data.missingAcceptanceCriteria?.length) {
    lines.push("MISSING ACCEPTANCE CRITERIA:")
    data.missingAcceptanceCriteria.forEach((ac) =>
      lines.push(`  - ${ac.id}: ${ac.description}`)
    )
    lines.push("")
  }
  if (data.risks?.length) {
    lines.push("RISKS:")
    data.risks.forEach((r) => lines.push(`  - ${r}`))
    lines.push("")
  }
  return lines.join("\n")
}

function renderAdditionalSections(rest: Record<string, unknown>) {
  const knownKeys = new Set(["title", "summary", "requirementGaps", "missingAcceptanceCriteria", "risks", "timestamp"])
  const extraKeys = Object.keys(rest).filter((k) => !knownKeys.has(k))
  if (extraKeys.length === 0) return null

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <FileText className="h-4 w-4 text-muted-foreground" />
          Additional Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {extraKeys.map((key) => {
            const value = rest[key]
            return (
              <div key={key}>
                <h4 className="mb-1 text-sm font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</h4>
                <div className="text-sm text-muted-foreground">
                  {Array.isArray(value) ? (
                    <ul className="space-y-1">
                      {value.map((item: unknown, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                          <span>{String(item)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : typeof value === "object" && value !== null ? (
                    <pre className="whitespace-pre-wrap text-xs">{JSON.stringify(value, null, 2)}</pre>
                  ) : (
                    <span>{String(value)}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
