"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestData() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testData", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate test data. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Data Generator"
      description="Generate realistic testing datasets based on your requirements."
      buttonLabel="Generate Test Data"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
