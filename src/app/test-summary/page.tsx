"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestSummary() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testSummary", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate test summary. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Summary Report"
      description="Generate a professional QA Test Summary Report from execution results."
      buttonLabel="Generate Report"
      showUrlInput={false}
      placeholder="Paste your execution summary or test results here..."
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
