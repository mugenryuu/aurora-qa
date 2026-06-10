"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "test-plan"

const demoData = {
  title: "User Login - Test Plan",
  summary: [
    "Comprehensive test plan covering authentication, authorization, and session management",
    "Total estimated test cases: 45 across 6 test suites",
    "Automation coverage target: 70%",
  ],
  testPlanSections: [
    { name: "Functional Testing", testCases: 15, description: "Core login/logout, password reset, remember me" },
    { name: "Validation Testing", testCases: 10, description: "Input validation, error messages, field constraints" },
    { name: "Security Testing", testCases: 8, description: "SQL injection, XSS, brute force protection, session security" },
    { name: "Performance Testing", testCases: 5, description: "Load time, concurrent users, response times" },
    { name: "Compatibility Testing", testCases: 4, description: "Cross-browser, mobile responsiveness, screen sizes" },
    { name: "Regression Testing", testCases: 3, description: "Smoke tests for existing functionality" },
  ],
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
}

export default function TestPlan() {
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
      const data = await callN8nWebhook("testPlan", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Plan Generator"
      description="Generate a structured test plan from documentation or requirement text."
      buttonLabel="Generate Test Plan"
      showUrlInput={false}
      placeholder="Paste your documentation or requirement text here..."
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
