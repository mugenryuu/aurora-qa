"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "test-cases"

const demoData = {
  title: "User Login - Test Cases",
  summary: [
    "3 test cases generated from requirements",
    "Coverage includes positive, negative, and edge case scenarios",
    "All test cases include preconditions, steps, and expected results",
  ],
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
  testCases: [
    {
      id: "TC01",
      title: "Verify successful login with valid credentials",
      preconditions: "User is registered with email user@example.com and password ValidPass123",
      steps: ["Navigate to /login", "Enter user@example.com in email field", "Enter ValidPass123 in password field", "Click Sign In button"],
      expectedResult: "User is redirected to dashboard. Welcome message displayed.",
      testData: "Email: user@example.com, Password: ValidPass123",
    },
    {
      id: "TC02",
      title: "Verify login fails with incorrect password",
      preconditions: "User is registered with email user@example.com",
      steps: ["Navigate to /login", "Enter user@example.com in email field", "Enter WrongPass456 in password field", "Click Sign In button"],
      expectedResult: "Error message 'Invalid email or password' is displayed. User remains on login page.",
      testData: "Email: user@example.com, Password: WrongPass456",
    },
    {
      id: "TC03",
      title: "Verify login with unregistered email",
      preconditions: "No user exists with email unknown@test.com",
      steps: ["Navigate to /login", "Enter unknown@test.com in email field", "Enter AnyPass789 in password field", "Click Sign In button"],
      expectedResult: "Error message 'Invalid email or password' is displayed. No indication of whether email exists.",
      testData: "Email: unknown@test.com, Password: AnyPass789",
    },
  ],
}

export default function TestCases() {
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
      const data = await callN8nWebhook("testCases", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Test Case Generator"
      description="Generate detailed test cases with preconditions, steps, and expected results."
      buttonLabel="Generate Test Cases"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
