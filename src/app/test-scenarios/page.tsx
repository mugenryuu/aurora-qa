"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"

export default function TestScenarios() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<unknown>(null)

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResult(null)
    try {
      const data = await callN8nWebhook("testScenarios", input)
      setResult(data)
    } catch {
      setResult({ error: "Failed to generate test scenarios. Check your n8n webhook configuration." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Scenario Generator"
      description="Generate comprehensive test scenarios from Jira tickets or user stories."
      buttonLabel="Generate Test Scenarios"
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
