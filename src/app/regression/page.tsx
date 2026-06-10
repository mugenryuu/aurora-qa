"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "regression"

const demoData = {
  title: "User Login - Regression Analysis",
  summary: [
    "Identified 5 impacted modules requiring regression testing",
    "High-risk areas: Session management, User profile, Dashboard access",
    "Recommended regression scope: 32 test cases across 3 critical modules",
  ],
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
  impactedModules: [
    { module: "Authentication", impact: "High", reason: "Core login logic changes affect all authentication flows" },
    { module: "Session Management", impact: "High", reason: "Token generation and validation directly impacted" },
    { module: "User Profile", impact: "Medium", reason: "Profile access depends on authentication state" },
    { module: "Dashboard", impact: "Medium", reason: "Dashboard data loading requires valid session" },
    { module: "Password Recovery", impact: "Low", reason: "Recovery flow uses separate authentication path" },
  ],
  suggestedRegressionScope: "Full regression on Authentication and Session modules. Smoke test on Profile and Dashboard.",
}

export default function Regression() {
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
      const data = await callN8nWebhook("regression", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Regression Analyzer"
      description="Identify impacted modules and suggested regression scope for your changes."
      buttonLabel="Analyze Regression"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
