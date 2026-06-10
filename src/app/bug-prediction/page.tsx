"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "bug-prediction"

const demoData = {
  title: "User Login - Bug Prediction",
  summary: [
    "Predicted 4 high-probability defect areas in login functionality",
    "Authentication boundary conditions are most likely to contain bugs",
    "Security-related defects rated as critical severity",
  ],
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
  predictions: [
    { area: "Password validation", probability: "High", severity: "Critical", reasoning: "Special characters and Unicode input often cause unexpected behavior in validation logic" },
    { area: "Session timeout handling", probability: "High", severity: "Major", reasoning: "Edge cases around concurrent sessions and token expiry are commonly missed" },
    { area: "Error message consistency", probability: "Medium", severity: "Minor", reasoning: "Multiple login paths (OAuth, SSO) may return inconsistent error formats" },
    { area: "Remember me functionality", probability: "Medium", severity: "Major", reasoning: "Persistent cookies and token storage implementation is error-prone" },
  ],
}

export default function BugPrediction() {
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
      const data = await callN8nWebhook("bugPrediction", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Bug Prediction"
      description="Identify likely defect-prone areas and get reasoning for predictions."
      buttonLabel="Predict Bugs"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
