"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function Regression() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("regression", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to analyze regression impact. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Regression Analyzer"
      description="Identify impacted modules and suggested regression scope for your changes."
      buttonLabel="Analyze Regression"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
