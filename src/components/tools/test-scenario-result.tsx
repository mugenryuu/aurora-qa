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
  ChevronDown,
  ChevronRight,
  FileJson,
  FileDown,
  FunctionSquare,
  CheckSquare,
  AlertTriangle,
  Bug,
  Shield,
  Paintbrush,
} from "lucide-react"

interface ScenarioGroups {
  functional?: string[]
  validation?: string[]
  negative?: string[]
  edgeCases?: string[]
  security?: string[]
  usability?: string[]
}

interface ScenarioData {
  scenarios?: ScenarioGroups
  functional?: string[]
  validation?: string[]
  negative?: string[]
  edgeCases?: string[]
  security?: string[]
  usability?: string[]
}

function extractGroups(data: ScenarioData): ScenarioGroups {
  if (data.scenarios) return data.scenarios
  const groups: ScenarioGroups = {}
  const keys: (keyof ScenarioGroups)[] = ["functional", "validation", "negative", "edgeCases", "security", "usability"]
  for (const key of keys) {
    if (data[key]?.length) groups[key] = data[key]
  }
  return groups
}

function isScenarioData(data: unknown): data is ScenarioData {
  if (typeof data !== "object" || data === null) return false
  const d = data as Record<string, unknown>
  if (d.scenarios && typeof d.scenarios === "object") return true
  const groupKeys = ["functional", "validation", "negative", "edgeCases", "security", "usability"]
  return groupKeys.some((k) => Array.isArray(d[k]))
}

const groupMeta: Record<
  string,
  { label: string; icon: React.ElementType; color: string }
> = {
  functional: { label: "Functional", icon: FunctionSquare, color: "text-blue-600 dark:text-blue-400" },
  validation: { label: "Validation", icon: CheckSquare, color: "text-green-600 dark:text-green-400" },
  negative: { label: "Negative", icon: AlertTriangle, color: "text-amber-600 dark:text-amber-400" },
  edgeCases: { label: "Edge Cases", icon: Bug, color: "text-purple-600 dark:text-purple-400" },
  security: { label: "Security", icon: Shield, color: "text-red-600 dark:text-red-400" },
  usability: { label: "Usability", icon: Paintbrush, color: "text-sky-600 dark:text-sky-400" },
}

const groupOrder = ["functional", "validation", "negative", "edgeCases", "security", "usability"]

function GroupSection({ groupKey, scenarios, defaultOpen = true }: { groupKey: string; scenarios: string[]; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const meta = groupMeta[groupKey]
  const Icon = meta?.icon || FunctionSquare

  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-6 py-4 text-left transition-colors hover:bg-muted/50"
      >
        {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        <Icon className={cn("h-4 w-4", meta?.color)} />
        <span className="font-semibold text-sm">{meta?.label || groupKey}</span>
        <Badge variant="secondary" className="ml-auto text-xs">{scenarios.length}</Badge>
      </button>

      {open && (
        <div className="divide-y divide-border border-t">
          {scenarios.map((scenario, i) => (
            <ScenarioRow key={i} text={scenario} index={i} groupKey={groupKey} />
          ))}
        </div>
      )}
    </Card>
  )
}

function ScenarioRow({ text, index, groupKey }: { text: string; index: number; groupKey: string }) {
  const [copied, setCopied] = React.useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-start gap-3 px-6 py-4 transition-colors hover:bg-muted/20">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground">
        {index + 1}
      </span>
      <p className="flex-1 text-sm leading-relaxed">{text}</p>
      <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity" onClick={handleCopy}>
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </Button>
    </div>
  )
}

function scenariosToMarkdown(groups: ScenarioGroups): string {
  const lines: string[] = ["# Test Scenarios\n"]
  for (const key of groupOrder) {
    const items = groups[key as keyof ScenarioGroups]
    if (!items?.length) continue
    const meta = groupMeta[key]
    lines.push(`## ${meta?.label || key}\n`)
    items.forEach((s, i) => lines.push(`${i + 1}. ${s}`))
    lines.push("")
  }
  return lines.join("\n")
}

function scenariosToJiraFormat(groups: ScenarioGroups): string {
  const lines: string[] = ["h1. Test Scenarios\n"]
  for (const key of groupOrder) {
    const items = groups[key as keyof ScenarioGroups]
    if (!items?.length) continue
    const meta = groupMeta[key]
    lines.push(`h2. ${meta?.label || key}\n`)
    items.forEach((s, i) => lines.push(`# ${s}`))
    lines.push("")
  }
  return lines.join("\n")
}

export function TestScenarioResult({ data }: { data: unknown }) {
  if (!isScenarioData(data)) return null

  const groups = extractGroups(data)
  const entries = groupOrder
    .map((key) => [key, groups[key as keyof ScenarioGroups]] as const)
    .filter(([, items]) => items?.length)

  const total = entries.reduce((sum, [, items]) => sum + (items?.length ?? 0), 0)

  const metrics = entries.map(([key, items]) => ({
    label: groupMeta[key]?.label || key,
    value: items?.length ?? 0,
  }))

  const [copiedFormat, setCopiedFormat] = React.useState<string | null>(null)

  async function copy(format: "json" | "markdown" | "jira") {
    const content = format === "json"
      ? JSON.stringify(data, null, 2)
      : format === "jira"
        ? scenariosToJiraFormat(groups)
        : scenariosToMarkdown(groups)
    await navigator.clipboard.writeText(content)
    setCopiedFormat(format)
    setTimeout(() => setCopiedFormat(null), 2000)
  }

  async function download(format: "json" | "md" | "jira") {
    const content = format === "json"
      ? JSON.stringify(data, null, 2)
      : format === "jira"
        ? scenariosToJiraFormat(groups)
        : scenariosToMarkdown(groups)
    const ext = format === "jira" ? "txt" : format
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = window.document.createElement("a")
    a.href = url
    a.download = `test-scenarios.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight">Test Scenario Generation</h2>
            <Badge variant="default" className="bg-primary/10 text-primary hover:bg-primary/20">AI Generated</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Structured QA scenarios generated from requirements
          </p>
        </div>

        {entries.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <div className="rounded-lg border border-border bg-card px-4 py-2.5 text-center min-w-[80px]">
              <div className="text-lg font-bold text-primary">{total}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            {metrics.map((m) => (
              <div key={m.label} className="rounded-lg border border-border bg-card px-4 py-2.5 text-center min-w-[80px]">
                <div className="text-lg font-bold text-primary">{m.value}</div>
                <div className="text-xs text-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4">
          {entries.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                No scenarios were generated. Try adjusting your input.
              </CardContent>
            </Card>
          )}

          {entries.map(([key, items]) => (
            <GroupSection
              key={key}
              groupKey={key}
              scenarios={items!}
              defaultOpen={key === "functional" || key === "validation" || key === "negative"}
            />
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="lg:sticky lg:top-6 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Export</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start h-8 text-xs" onClick={() => copy("markdown")}>
                {copiedFormat === "markdown" ? <Check className="h-3.5 w-3.5 mr-2" /> : <Copy className="h-3.5 w-3.5 mr-2" />}
                Copy Markdown
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start h-8 text-xs" onClick={() => copy("json")}>
                {copiedFormat === "json" ? <Check className="h-3.5 w-3.5 mr-2" /> : <Copy className="h-3.5 w-3.5 mr-2" />}
                Copy JSON
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start h-8 text-xs" onClick={() => copy("jira")}>
                {copiedFormat === "jira" ? <Check className="h-3.5 w-3.5 mr-2" /> : <Copy className="h-3.5 w-3.5 mr-2" />}
                Export to Jira Format
              </Button>
              <Separator />
              <Button variant="ghost" size="sm" className="w-full justify-start h-8 text-xs" onClick={() => download("json")}>
                <FileJson className="h-3.5 w-3.5 mr-2" /> Download .json
              </Button>
              <Button variant="ghost" size="sm" className="w-full justify-start h-8 text-xs" onClick={() => download("md")}>
                <FileDown className="h-3.5 w-3.5 mr-2" /> Download .md
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
