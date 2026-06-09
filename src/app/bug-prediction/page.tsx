"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function BugPrediction() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("bugPrediction", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to predict bugs. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Bug Prediction"
      description="Identify likely defect-prone areas and get reasoning for predictions."
      buttonLabel="Predict Bugs"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
