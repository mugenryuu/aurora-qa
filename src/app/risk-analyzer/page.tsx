"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function RiskAnalyzer() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("riskAnalysis", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to analyze risks. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Risk Analyzer"
      description="Identify functional, business, technical risks and edge cases from your requirements."
      buttonLabel="Analyze Risks"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
