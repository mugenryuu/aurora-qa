"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "test-estimation"

const demoData = {
  title: "User Login - Test Estimation",
  summary: [
    "Estimated total QA effort: 24 hours",
    "Complexity rated as Medium-High due to authentication security requirements",
    "Risk score of 7/10 recommended dedicated security testing",
  ],
  estimation: {
    hours: 24,
    complexity: "Medium-High",
    riskScore: "7/10",
    recommendedQaEffort: "2 QA engineers x 3 days = 24 person-hours",
    breakdown: {
      testDesign: 6,
      testExecution: 12,
      automation: 4,
      securityTesting: 2,
    },
  },
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
}

export default function TestEstimation() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResultState] = React.useState<unknown>(null)

  React.useEffect(() => {
    const saved = loadResult(STORAGE_KEY)
    if (saved) setResultState(saved)
  }, [])

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResultState(null)
    try {
      const data = await callN8nWebhook("testEstimation", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Estimation"
      description="Get estimated hours, complexity, risk score, and recommended QA effort."
      buttonLabel="Estimate"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
