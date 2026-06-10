"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { saveResult, loadResult } from "@/lib/persist"

const STORAGE_KEY = "jira-analyzer"

const demoData = {
  title: "User Login",
  summary: [
    "User can log in with registered email and password",
    "System validates credentials against database",
    "Session token is generated on successful authentication",
    "Invalid credentials return descriptive error message",
  ],
  requirementGaps: [
    "No mention of password complexity requirements",
    "Account lockout policy after failed attempts not specified",
    "Session timeout duration is undefined",
    "Multi-factor authentication not addressed",
  ],
  missingAcceptanceCriteria: [
    { id: "AC09", description: "Email format validation: error displayed when email does not match standard pattern" },
    { id: "AC10", description: "Password field masks input characters by default" },
    { id: "AC11", description: "Remember me functionality persists session for 30 days" },
    { id: "AC12", description: "Error message does not reveal whether email or password was incorrect" },
    { id: "AC13", description: "Successful login redirects user to dashboard within 2 seconds" },
  ],
  risks: [
    "Brute force attacks on login endpoint without rate limiting",
    "Session fixation vulnerability if token is not regenerated",
    "Credential stuffing attacks from reused passwords",
    "Information disclosure through verbose error messages",
  ],
}

export default function JiraAnalyzer() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResultState] = React.useState<unknown>(null)

  function setResult(data: unknown) {
    setResultState(data)
    if (data) saveResult(STORAGE_KEY, data)
  }

  React.useEffect(() => {
    const saved = loadResult(STORAGE_KEY)
    if (saved) setResultState(saved)
  }, [])

  async function handleSubmit(input: { content: string; url?: string }) {
    setLoading(true)
    setResultState(null)
    try {
      const data = await callN8nWebhook("jiraAnalyzer", input)
      setResult(data)
    } catch {
      setResult(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Jira Analyzer"
      description="Analyze Jira tickets and extract structured insights, acceptance criteria, and key details."
      buttonLabel="Analyze Jira"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
