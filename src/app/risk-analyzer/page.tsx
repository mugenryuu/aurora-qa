"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "risk-analyzer"

const demoData = {
  title: "User Login - Risk Analysis",
  summary: [
    "Identified 4 functional risks, 3 business risks, 5 technical risks, and 6 edge cases",
    "Overall risk score: High - authentication is a critical system boundary",
    "Recommended mitigation strategies included for all high-severity items",
  ],
  requirementGaps: [
    "No rate limiting specification for login attempts",
    "Password recovery flow not addressed in requirements",
    "Session management policy undefined",
  ],
  missingAcceptanceCriteria: [
    { id: "R01", description: "Implement rate limiting: max 5 failed attempts per IP per minute" },
    { id: "R02", description: "Define session timeout at 30 minutes of inactivity" },
    { id: "R03", description: "Add CAPTCHA after 3 failed login attempts" },
  ],
  risks: [
    "Authentication bypass via SQL injection in email field",
    "Brute force attack on login endpoint without rate limiting",
    "Session hijacking via XSS if tokens are stored insecurely",
    "Credential stuffing from third-party data breaches",
    "Account enumeration via response timing differences",
  ],
}

export default function RiskAnalyzer() {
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
      const data = await callN8nWebhook("riskAnalysis", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Risk Analyzer"
      description="Identify functional, business, technical risks and edge cases from your requirements."
      buttonLabel="Analyze Risks"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
