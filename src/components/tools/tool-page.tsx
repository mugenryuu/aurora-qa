"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { Copy, Check, Download } from "lucide-react"

interface ToolPageProps {
  title: string
  description: string
  placeholder?: string
  buttonLabel: string
  showUrlInput?: boolean
  onSubmit: (input: { content: string; url?: string }) => Promise<void>
  loading: boolean
  result: unknown
}

export function ToolPageLayout({
  title,
  description,
  placeholder = "Paste your Jira ticket or user story here...",
  buttonLabel,
  showUrlInput = true,
  onSubmit,
  loading,
  result,
}: ToolPageProps) {
  const [content, setContent] = React.useState("")
  const [url, setUrl] = React.useState("")
  const hasResult = result !== null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit({ content, url: url || undefined })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Input</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {showUrlInput && (
              <div className="space-y-2">
                <Label htmlFor="url">Jira URL (optional)</Label>
                <Input
                  id="url"
                  placeholder="https://your-domain.atlassian.net/browse/PROJ-123"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="content">
                {showUrlInput ? "Or paste your Jira description / user story" : "Paste your content"}
              </Label>
              <Textarea
                id="content"
                placeholder={placeholder}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[180px]"
              />
            </div>

            <Button type="submit" disabled={loading || (!content && !url)} className="w-full sm:w-auto">
              {loading ? "Processing..." : buttonLabel}
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      )}

      {!loading && hasResult ? (
        <ResultDisplay data={result} />
      ) : null}
    </div>
  )
}

interface ResultDisplayProps {
  data: unknown
}

function ResultDisplay({ data }: ResultDisplayProps) {
  const [copied, setCopied] = React.useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleExport(format: "json" | "markdown") {
    const content = format === "json"
      ? JSON.stringify(data, null, 2)
      : formatAsMarkdown(data)
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = window.document.createElement("a")
    a.href = url
    a.download = `result.${format}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Result</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("json")}>
            <Download className="h-4 w-4 mr-1" /> JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("markdown")}>
            <Download className="h-4 w-4 mr-1" /> Markdown
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      </CardContent>
    </Card>
  )
}

function formatAsMarkdown(data: unknown): string {
  if (Array.isArray(data)) {
    return data.map((item) => formatAsMarkdown(item)).join("\n\n")
  }
  if (typeof data === "object" && data !== null) {
    return Object.entries(data)
      .map(([key, value]) => `**${key}**: ${typeof value === "object" ? formatAsMarkdown(value) : value}`)
      .join("\n")
  }
  return String(data)
}
