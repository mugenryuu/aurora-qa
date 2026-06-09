"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileSearch,
  FileText,
  TestTube,
  Database,
  Tags,
  AlertTriangle,
  GitCompare,
  Clock,
  Bug,
  ClipboardList,
  FileBarChart,
  History,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import React from "react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jira-analyzer", label: "Jira Analyzer", icon: FileSearch },
  { href: "/test-scenarios", label: "Test Scenario Generator", icon: FileText },
  { href: "/test-cases", label: "Test Case Generator", icon: TestTube },
  { href: "/test-data", label: "Test Data Generator", icon: Database },
  { href: "/classification", label: "Classification Generator", icon: Tags },
  { href: "/risk-analyzer", label: "Risk Analyzer", icon: AlertTriangle },
  { href: "/regression", label: "Regression Analyzer", icon: GitCompare },
  { href: "/test-estimation", label: "Test Estimation", icon: Clock },
  { href: "/bug-prediction", label: "Bug Prediction", icon: Bug },
  { href: "/test-plan", label: "Test Plan Generator", icon: ClipboardList },
  { href: "/test-summary", label: "Test Summary Report", icon: FileBarChart },
  { href: "/history", label: "History", icon: History },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-sidebar transition-all duration-200",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-border px-4">
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight text-primary">AURORA QA</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto h-8 w-8"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-sidebar-foreground hover:text-foreground",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
