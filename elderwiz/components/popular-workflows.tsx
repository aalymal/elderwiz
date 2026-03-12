import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function PopularWorkflows() {
  const workflows = [
    { id: "medicaid", label: "Apply for Medicaid", query: "apply for medicaid" },
    { id: "medicare", label: "Enroll in Medicare", query: "enroll in medicare" },
    { id: "nursing-home", label: "Find a nursing home", query: "find a nursing home" },
    { id: "power-of-attorney", label: "Set up power of attorney", query: "set up power of attorney" },
    { id: "home-care", label: "Arrange home care", query: "arrange home care" },
    { id: "social-security", label: "Apply for Social Security", query: "apply for social security" },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {workflows.map((workflow) => (
        <Link key={workflow.id} href={`/workflow/start?query=${encodeURIComponent(workflow.query)}`}>
          <Badge
            variant="outline"
            className="px-4 py-2 text-base bg-white hover:bg-slate-100 cursor-pointer transition-colors"
          >
            {workflow.label}
          </Badge>
        </Link>
      ))}
    </div>
  )
}
