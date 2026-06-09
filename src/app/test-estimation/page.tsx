"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestEstimation() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testEstimation", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate estimation. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Estimation"
      description="Get estimated hours, complexity, risk score, and recommended QA effort."
      buttonLabel="Estimate"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
