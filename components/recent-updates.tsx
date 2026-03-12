import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function RecentUpdates() {
  const updates = [
    {
      id: 1,
      title: "Medicare Part B Premium Decrease for 2024",
      description: "The standard monthly premium for Medicare Part B will decrease by $4.50 to $164.90 in 2024.",
      date: "May 12, 2024",
      category: "Medicare",
      source: "CMS.gov",
      link: "/updates/medicare-part-b-premium-2024",
    },
    {
      id: 2,
      title: "New Medicaid Home Care Waiver Program in California",
      description:
        "California expands its Home and Community-Based Services waiver to include more services for seniors.",
      date: "May 8, 2024",
      category: "Medicaid",
      source: "CA.gov",
      link: "/updates/california-hcbs-waiver-expansion",
    },
    {
      id: 3,
      title: "Social Security COLA Projection for 2025",
      description: "Early projections suggest a 2.6% Cost of Living Adjustment for Social Security benefits in 2025.",
      date: "May 5, 2024",
      category: "Social Security",
      source: "SSA.gov",
      link: "/updates/social-security-cola-2025-projection",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {updates.map((update) => (
        <Card key={update.id}>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start mb-2">
              <Badge variant="outline">{update.category}</Badge>
              <span className="text-xs text-muted-foreground">{update.date}</span>
            </div>
            <CardTitle className="text-lg">{update.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">{update.description}</CardDescription>
          </CardContent>
          <CardFooter className="flex justify-between pt-0">
            <span className="text-xs text-muted-foreground">Source: {update.source}</span>
            <Link href={update.link} className="text-sm font-medium text-teal-600 hover:underline">
              Read more
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
