import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { FileText, ListChecks, ExternalLink } from "lucide-react"

interface ResourceCardProps {
  title: string
  description: string
  type: "article" | "guide" | "external"
  category: string
  href: string
  className?: string
}

export default function ResourceCard({ title, description, type, category, href, className }: ResourceCardProps) {
  return (
    <Card className={cn("transition-all hover:shadow-md", className)}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-2">
          {type === "article" && <FileText className="h-5 w-5 text-teal-600" />}
          {type === "guide" && <ListChecks className="h-5 w-5 text-teal-600" />}
          {type === "external" && <ExternalLink className="h-5 w-5 text-teal-600" />}
          <Badge variant="outline" className="text-xs">
            {category}
          </Badge>
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-sm line-clamp-2">{description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Link href={href} className="text-sm font-medium text-teal-600 hover:text-teal-700 hover:underline">
          {type === "article" && "Read More"}
          {type === "guide" && "View Step-by-Step Guide"}
          {type === "external" && "Visit Resource"}
        </Link>
      </CardFooter>
    </Card>
  )
}
