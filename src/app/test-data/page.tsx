"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "test-data"

const demoData = {
  title: "User Login - Test Data",
  summary: [
    "Generated 12 test data entries for login functionality",
    "Covers valid, invalid, boundary, and special character inputs",
    "Data ready for direct use in test execution",
  ],
  testDataRecords: [
    { field: "Email", validData: "user@example.com", invalidData: "invalid-email", boundaryData: "a@b.co", specialChars: "user+tag@example.com" },
    { field: "Password", validData: "SecurePass1", invalidData: "short", boundaryData: "Abcd1234", specialChars: "P@ssw0rd!\"#$" },
    { field: "Username", validData: "john_doe", invalidData: "", boundaryData: "ab", specialChars: "john<doe>" },
  ],
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
}

export default function TestData() {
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
      const data = await callN8nWebhook("testData", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Data Generator"
      description="Generate realistic testing datasets based on your requirements."
      buttonLabel="Generate Test Data"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
