"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { AIAnalysisResult } from "@/components/tools/ai-analysis-result"
import { saveResult, loadResult } from "@/lib/persist"

interface ToolPageProps {
  title: string
  description: string
  placeholder?: string
  buttonLabel: string
  showUrlInput?: boolean
  storageKey?: string
  onSubmit: (input: { content: string; url?: string }) => Promise<void>
  loading: boolean
  result: unknown
  onResultChange?: (data: unknown) => void
}

export function ToolPageLayout({
  title,
  description,
  placeholder = "Paste your Jira ticket or user story here...",
  buttonLabel,
  showUrlInput = true,
  storageKey,
  onSubmit,
  loading,
  result,
  onResultChange,
}: ToolPageProps) {
  const [content, setContent] = React.useState("")
  const [url, setUrl] = React.useState("")
  const [persisted, setPersisted] = React.useState<unknown>(null)
  const hasResult = (result || persisted) !== null

  React.useEffect(() => {
    if (storageKey) {
      const saved = loadResult(storageKey)
      if (saved) setPersisted(saved)
    }
  }, [storageKey])

  React.useEffect(() => {
    if (result && storageKey) {
      saveResult(storageKey, result)
    }
  }, [result, storageKey])

  const displayResult = result || persisted

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPersisted(null)
    if (onResultChange) onResultChange(null)
    await onSubmit({ content, url: url || undefined })
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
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

      {!loading && displayResult ? (
        <AIAnalysisResult data={displayResult} />
      ) : null}
    </div>
  )
}
