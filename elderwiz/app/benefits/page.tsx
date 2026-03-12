import Link from "next/link"
import { Search, Filter, ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function BenefitsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b sticky top-0 bg-white z-10">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-teal-600"
            >
              <path d="M16 6.27A4 4 0 1 1 8.54 5M12 15V9" />
              <path d="M16 13v3a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-3" />
            </svg>
            <span className="text-xl font-semibold text-teal-600">ElderWise</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/benefits" className="text-sm font-medium hover:underline">
              Benefits
            </Link>
            <Link href="/services" className="text-sm font-medium hover:underline">
              Services
            </Link>
            <Link href="/tools" className="text-sm font-medium hover:underline">
              Tools
            </Link>
            <Link href="/guides" className="text-sm font-medium hover:underline">
              Guides
            </Link>
            <Button size="sm" variant="outline" asChild>
              <Link href="/dashboard">My Dashboard</Link>
            </Button>
          </nav>
          <Button variant="outline" size="icon" className="md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </header>

      <div className="bg-slate-50 border-b">
        <div className="container px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search benefits (e.g., Medicare, Social Security, Veterans)" className="pl-9" />
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </Button>

              <Button className="gap-2">
                <span>Search</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Financial Benefits & Assistance</h1>

          <div className="flex items-center gap-4">
            <Select defaultValue="relevance">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Sort by: Relevance</SelectItem>
                <SelectItem value="az">Sort by: A-Z</SelectItem>
                <SelectItem value="updated">Sort by: Recently Updated</SelectItem>
                <SelectItem value="popular">Sort by: Most Popular</SelectItem>
              </SelectContent>
            </Select>

            <Tabs defaultValue="grid">
              <TabsList className="grid w-16 grid-cols-2">
                <TabsTrigger value="grid" className="px-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <rect width="7" height="7" x="3" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="14" rx="1" />
                    <rect width="7" height="7" x="3" y="14" rx="1" />
                  </svg>
                </TabsTrigger>
                <TabsTrigger value="list" className="px-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <line x1="8" x2="21" y1="6" y2="6" />
                    <line x1="8" x2="21" y1="12" y2="12" />
                    <line x1="8" x2="21" y1="18" y2="18" />
                    <line x1="3" x2="3.01" y1="6" y2="6" />
                    <line x1="3" x2="3.01" y1="12" y2="12" />
                    <line x1="3" x2="3.01" y1="18" y2="18" />
                  </svg>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="overflow-hidden">
            <div className="h-2 bg-blue-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated May 2024 from Medicare.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>Medicare</CardTitle>
              <CardDescription>
                Federal health insurance program for people 65+ or with certain disabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Age 65+ or disabled</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>Online, phone, or in-person</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coverage</span>
                  <span>Hospital, medical, prescription</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.medicare.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/medicare">
                  <span>Compare Options</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-2 bg-green-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal/State</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated April 2024 from Medicaid.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>Medicaid</CardTitle>
              <CardDescription>
                Health coverage for eligible low-income adults, children, and people with disabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Income & asset limits vary by state</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>State Medicaid office</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coverage</span>
                  <span>Medical, long-term care</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.medicaid.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/medicaid">
                  <span>Check Eligibility</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-2 bg-yellow-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated May 2024 from SSA.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>Social Security Retirement</CardTitle>
              <CardDescription>
                Monthly benefits for retired workers who have paid into the Social Security system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Age 62+ with work credits</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>Online, phone, or in-person</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Benefit Amount</span>
                  <span>Based on lifetime earnings</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.ssa.gov/retirement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/social-security">
                  <span>Calculate Benefits</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-2 bg-purple-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated March 2024 from SSA.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>Supplemental Security Income (SSI)</CardTitle>
              <CardDescription>Cash assistance for low-income people who are 65+, blind, or disabled</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Age 65+ or disabled with limited income/assets</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>Social Security office</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Benefit Amount</span>
                  <span>Up to $914/month (individual, 2023)</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.ssa.gov/ssi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/ssi">
                  <span>Check Eligibility</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-2 bg-red-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated April 2024 from VA.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>VA Aid & Attendance</CardTitle>
              <CardDescription>
                Increased monthly pension for veterans and survivors who need regular aid
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Veterans with qualifying service & care needs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>VA regional office</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Benefit Amount</span>
                  <span>Varies based on need and dependents</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.va.gov/pension/aid-attendance-housebound"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/va-aid-attendance">
                  <span>Learn More</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-2 bg-orange-500" />
            <CardHeader>
              <div className="flex justify-between">
                <Badge>Federal</Badge>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">More information</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Last updated February 2024 from ACL.gov</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <CardTitle>SNAP for Seniors</CardTitle>
              <CardDescription>
                Food assistance program with special rules for adults 60+ and people with disabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Eligibility</span>
                  <span>Income limits, higher for 60+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application</span>
                  <span>State SNAP office</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Benefit Amount</span>
                  <span>Average $104/month for seniors</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.fns.usda.gov/snap/supplemental-nutrition-assistance-program"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button size="sm" asChild>
                <Link href="/benefits/snap">
                  <span>Check Eligibility</span>
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" disabled>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="h-8 w-8">
              1
            </Button>
            <Button variant="outline" className="h-8 w-8">
              2
            </Button>
            <Button variant="outline" className="h-8 w-8">
              3
            </Button>
            <Button variant="outline" size="icon">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>

      <footer className="border-t bg-slate-50">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} ElderWise. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
