"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TestScenarioResult } from "@/components/tools/test-scenario-result"
import { callN8nWebhook } from "@/lib/n8n"
import { saveResult, loadResult } from "@/lib/persist"
import { FlaskConical, FlaskRound, Smartphone, Monitor, Cog } from "lucide-react"

const STORAGE_KEY = "test-scenarios"

const demoData = {
  functional: [
    "User can log in with valid email and password",
    "User can reset password via email link",
    "User can update profile information",
    "User can view order history",
    "User can add items to shopping cart",
  ],
  validation: [
    "Email field validates correct format (user@example.com)",
    "Password field enforces minimum 8 character requirement",
    "Phone number field accepts international formats",
    "Date field rejects invalid dates like 32/13/2026",
    "Required fields show validation error when left empty",
  ],
  negative: [
    "Login fails with incorrect password and shows error",
    "Login fails for deactivated user account",
    "Registration fails when email already exists",
    "Password reset link expires after 24 hours",
    "API returns 400 for malformed request body",
  ],
  edgeCases: [
    "Multiple rapid login attempts trigger rate limiting",
    "Special characters in name fields are handled correctly",
    "Very long input (>1000 chars) is truncated or rejected",
    "Concurrent sessions from different IPs are handled",
    "Unicode characters in email addresses are accepted",
  ],
  security: [
    "SQL injection attempts in input fields are blocked",
    "XSS payloads in text fields are sanitized",
    "JWT tokens are validated on every API request",
    "Role-based access control prevents unauthorized data access",
    "Session timeout terminates inactive sessions after 30 minutes",
  ],
  usability: [
    "Tab order follows logical form field sequence",
    "Error messages are displayed inline near relevant fields",
    "Loading states show spinner or skeleton during API calls",
    "Confirmation dialog appears before destructive actions",
    "Mobile responsive layout adjusts to screen size",
  ],
}

export default function TestScenarios() {
  const [content, setContent] = React.useState("")
  const [url, setUrl] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResultState] = React.useState<unknown>(null)
  const [mode, setMode] = React.useState("strict")
  const [platform, setPlatform] = React.useState("web")

  function setResult(data: unknown) {
    setResultState(data)
    saveResult(STORAGE_KEY, data)
  }

  React.useEffect(() => {
    const saved = loadResult(STORAGE_KEY)
    if (saved) setResultState(saved)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setResultState(null)
    try {
      const data = await callN8nWebhook("testScenarios", { content, url: url || undefined, mode, platform })
      setResult(data)
    } catch {
      setResult(demoData)
    } finally {
      setLoading(false)
    }
  }

  const hasResult = result !== null

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Test Scenario Generator</h1>
        <p className="mt-1 text-muted-foreground">
          Generate structured test scenarios from Jira tickets or user stories.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Input</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url">Jira URL (optional)</Label>
              <Input
                id="url"
                placeholder="https://your-domain.atlassian.net/browse/PROJ-123"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Or paste your user story / requirement</Label>
              <Textarea
                id="content"
                placeholder="Paste your Jira ticket or user story here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[180px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Mode</Label>
                <ToggleGroup type="single" value={mode} onValueChange={(v) => v && setMode(v)}>
                  <ToggleGroupItem value="strict" size="sm" className="gap-1.5">
                    <FlaskConical className="h-3.5 w-3.5" /> Strict
                  </ToggleGroupItem>
                  <ToggleGroupItem value="exploratory" size="sm" className="gap-1.5">
                    <FlaskRound className="h-3.5 w-3.5" /> Exploratory
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Platform</Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="h-9 w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">
                      <span className="flex items-center gap-2"><Monitor className="h-3.5 w-3.5" /> Web</span>
                    </SelectItem>
                    <SelectItem value="mobile">
                      <span className="flex items-center gap-2"><Smartphone className="h-3.5 w-3.5" /> Mobile</span>
                    </SelectItem>
                    <SelectItem value="api">
                      <span className="flex items-center gap-2"><Cog className="h-3.5 w-3.5" /> API</span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" disabled={loading || (!content && !url)} className="w-full sm:w-auto">
              {loading ? "Generating..." : "Generate Test Scenarios"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Generating Scenarios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      )}

      {!loading && hasResult ? (
        <TestScenarioResult data={result} />
      ) : null}
    </div>
  )
}
