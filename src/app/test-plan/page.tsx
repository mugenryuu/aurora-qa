"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestPlan() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testPlan", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate test plan. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Plan Generator"
      description="Generate a structured test plan from documentation or requirement text."
      buttonLabel="Generate Test Plan"
      showUrlInput={false}
      placeholder="Paste your documentation or requirement text here..."
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
