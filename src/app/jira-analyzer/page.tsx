"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function JiraAnalyzer() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("jiraAnalyzer", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to analyze Jira ticket. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Jira Analyzer"
      description="Analyze Jira tickets and extract structured insights, acceptance criteria, and key details."
      buttonLabel="Analyze Jira"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
