"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestCases() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testCases", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate test cases. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Case Generator"
      description="Generate detailed test cases with preconditions, steps, and expected results."
      buttonLabel="Generate Test Cases"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
