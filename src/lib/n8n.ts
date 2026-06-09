const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_BASE_URL || "http://localhost:5678"

const WEBHOOKS = {
  jiraAnalyzer: `${N8N_BASE_URL}/webhook/jira-analyzer`,
  testScenarios: `${N8N_BASE_URL}/webhook/test-scenarios`,
  testCases: `${N8N_BASE_URL}/webhook/test-cases`,
  testData: `${N8N_BASE_URL}/webhook/test-data`,
  classification: `${N8N_BASE_URL}/webhook/classification`,
  riskAnalysis: `${N8N_BASE_URL}/webhook/risk-analysis`,
  regression: `${N8N_BASE_URL}/webhook/regression`,
  testEstimation: `${N8N_BASE_URL}/webhook/test-estimation`,
  bugPrediction: `${N8N_BASE_URL}/webhook/bug-prediction`,
  testPlan: `${N8N_BASE_URL}/webhook/test-plan`,
  testSummary: `${N8N_BASE_URL}/webhook/test-summary`,
} as const

export type WebhookKey = keyof typeof WEBHOOKS

export async function callN8nWebhook(webhook: WebhookKey, input: { content: string; url?: string }) {
  const response = await fetch(WEBHOOKS[webhook], {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error(`n8n webhook error: ${response.statusText}`)
  }

  return response.json()
}
