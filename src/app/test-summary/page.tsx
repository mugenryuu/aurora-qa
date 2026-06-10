"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "test-summary"

const demoData = {
  title: "Sprint 24 - Test Summary Report",
  summary: [
    "Total test cases executed: 142",
    "Passed: 128 (90.1%) | Failed: 9 (6.3%) | Blocked: 5 (3.5%)",
    "Critical defects found: 2 | High: 4 | Medium: 8 | Low: 3",
    "Test coverage achieved: 87% of requirements",
  ],
  requirementGaps: [
    "Password reset functionality not fully covered - missing 3 edge cases",
    "Mobile responsive layout testing incomplete for 2 screen sizes",
    "API rate limiting tests not executed due to environment limitations",
  ],
  missingAcceptanceCriteria: [
    { id: "AC14", description: "Verify rate limiting response header is returned after 5 failed attempts" },
    { id: "AC15", description: "Confirm CAPTCHA appears after 3 consecutive failed login attempts" },
  ],
  risks: [
    "Security testing coverage at 60% - penetration tests deferred to next sprint",
    "Performance benchmarks not validated for peak load conditions",
    "Cross-browser testing pending for Safari and Firefox",
  ],
}

export default function TestSummary() {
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
      const data = await callN8nWebhook("testSummary", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Summary Report"
      description="Generate a professional QA Test Summary Report from execution results."
      buttonLabel="Generate Report"
      showUrlInput={false}
      placeholder="Paste your execution summary or test results here..."
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
