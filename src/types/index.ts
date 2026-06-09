export interface ExecutionHistory {
  id: string
  user_id: string
  tool: string
  input: string
  output: unknown
  status: "success" | "error"
  created_at: string
}

export interface ToolPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}
