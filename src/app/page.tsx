"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-4xl pt-16 pb-24">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          AI-Powered QA Intelligence Platform
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          QA Intelligence for{" "}
          <span className="text-primary">Modern Engineering Teams</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Paste a Jira ticket or user story and generate structured QA artifacts
          in seconds using automated workflows.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Button size="lg" className="gap-2">
            <Play className="h-4 w-4" />
            Generate QA Intelligence
          </Button>
          <Button variant="outline" size="lg" className="gap-2">
            View Demo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold">{feature.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

import { FileSearch, TestTube, AlertTriangle, FileText, Database, Tags } from "lucide-react"

const features = [
  {
    title: "Jira Analyzer",
    description: "Analyze Jira tickets and extract structured insights instantly.",
    icon: FileSearch,
  },
  {
    title: "Test Case Generator",
    description: "Generate comprehensive test cases from user stories.",
    icon: TestTube,
  },
  {
    title: "Risk Analyzer",
    description: "Identify functional, business, and technical risks.",
    icon: AlertTriangle,
  },
  {
    title: "Test Scenario Generator",
    description: "Create detailed test scenarios from requirements.",
    icon: FileText,
  },
  {
    title: "Test Data Generator",
    description: "Generate realistic testing datasets automatically.",
    icon: Database,
  },
  {
    title: "Classification Generator",
    description: "Auto-classify issues by severity, priority, and type.",
    icon: Tags,
  },
]
