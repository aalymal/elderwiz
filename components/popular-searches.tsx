import Link from "next/link"
import { TrendingUp } from "lucide-react"

export default function PopularSearches() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Popular Searches</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Link
          href="/search?q=medicare+enrollment"
          className="text-sm p-2 bg-slate-50 hover:bg-slate-100 rounded text-center"
        >
          Medicare Enrollment
        </Link>
        <Link
          href="/search?q=medicaid+eligibility"
          className="text-sm p-2 bg-slate-50 hover:bg-slate-100 rounded text-center"
        >
          Medicaid Eligibility
        </Link>
        <Link
          href="/search?q=nursing+home+costs"
          className="text-sm p-2 bg-slate-50 hover:bg-slate-100 rounded text-center"
        >
          Nursing Home Costs
        </Link>
        <Link
          href="/search?q=home+care+services"
          className="text-sm p-2 bg-slate-50 hover:bg-slate-100 rounded text-center"
        >
          Home Care Services
        </Link>
      </div>
    </div>
  )
}
