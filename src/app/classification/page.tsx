"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function Classification() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("classification", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate classification. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Classification Generator"
      description="Auto-classify issues by severity, priority, component, type, and suggested labels."
      buttonLabel="Generate Classification"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
