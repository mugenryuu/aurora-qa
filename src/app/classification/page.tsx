"use client"

import React from "react"
import { ToolPageLayout } from "@/components/tools/tool-page"
import { callN8nWebhook } from "@/lib/n8n"
import { loadResult } from "@/lib/persist"

const STORAGE_KEY = "classification"

const demoData = {
  title: "User Login - Classification",
  summary: [
    "Ticket classified as Feature enhancement with High priority",
    "Component identified as Authentication & Authorization",
    "Suggested labels aligned with standard QA taxonomy",
  ],
  classification: {
    severity: "Major",
    priority: "High",
    component: "Authentication",
    type: "Feature",
    suggestedLabels: ["login", "authentication", "security", "frontend"],
  },
  requirementGaps: [],
  missingAcceptanceCriteria: [],
  risks: [],
}

export default function Classification() {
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
      const data = await callN8nWebhook("classification", input)
      setResultState(data)
    } catch {
      setResultState(demoData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ToolPageLayout
      title="Classification Generator"
      description="Auto-classify issues by severity, priority, component, type, and suggested labels."
      buttonLabel="Generate Classification"
      storageKey={STORAGE_KEY}
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
    />
  )
}
