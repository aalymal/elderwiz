import Link from "next/link"
import { ArrowLeft, Check, X, ExternalLink, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function MedicarePage() {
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

      <div className="bg-blue-50 border-b">
        <div className="container px-4 py-6">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/benefits" className="flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Benefits</span>
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-blue-500">Federal</Badge>
                <Badge variant="outline">Healthcare</Badge>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold">Medicare</h1>
              <p className="text-muted-foreground">
                Federal health insurance program for people 65+ or with certain disabilities
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="gap-1" asChild>
                <a href="https://www.medicare.gov" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3 w-3" />
                  <span>Official Site</span>
                </a>
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <Download className="h-3 w-3" />
                <span>Save as PDF</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <Share2 className="h-3 w-3" />
                <span>Share</span>
              </Button>
              <Button size="sm">Add to Dashboard</Button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container px-4 py-8">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Medicare Options Comparison</CardTitle>
                <CardDescription>
                  Compare the different Medicare options to find what's right for your situation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="detailed">Detailed Comparison</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="pt-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-3 md:col-span-1">
                        <div className="bg-blue-50 p-4 rounded-lg text-center h-full flex flex-col">
                          <h3 className="font-bold mb-2">Original Medicare</h3>
                          <p className="text-sm text-muted-foreground mb-4">Parts A & B</p>
                          <div className="flex-grow">
                            <ul className="text-sm space-y-2 text-left">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>Choose any doctor that accepts Medicare</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>No referrals needed for specialists</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <X className="h-4 w-4 text-red-500 mt-0.5" />
                                <span>No prescription drug coverage (unless you add Part D)</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <X className="h-4 w-4 text-red-500 mt-0.5" />
                                <span>No coverage for vision, dental, or hearing</span>
                              </li>
                            </ul>
                          </div>
                          <Button className="mt-4" variant="outline" asChild>
                            <Link href="/benefits/medicare/original">Learn More</Link>
                          </Button>
                        </div>
                      </div>

                      <div className="col-span-3 md:col-span-1">
                        <div className="bg-blue-50 p-4 rounded-lg text-center h-full flex flex-col">
                          <h3 className="font-bold mb-2">Medicare Advantage</h3>
                          <p className="text-sm text-muted-foreground mb-4">Part C</p>
                          <div className="flex-grow">
                            <ul className="text-sm space-y-2 text-left">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>All-in-one bundled coverage</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>Usually includes prescription drugs</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>May include extra benefits like vision, dental, hearing</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <X className="h-4 w-4 text-red-500 mt-0.5" />
                                <span>Limited to network providers in most plans</span>
                              </li>
                            </ul>
                          </div>
                          <Button className="mt-4" variant="outline" asChild>
                            <Link href="/benefits/medicare/advantage">Learn More</Link>
                          </Button>
                        </div>
                      </div>

                      <div className="col-span-3 md:col-span-1">
                        <div className="bg-blue-50 p-4 rounded-lg text-center h-full flex flex-col">
                          <h3 className="font-bold mb-2">Medicare Supplements</h3>
                          <p className="text-sm text-muted-foreground mb-4">Medigap</p>
                          <div className="flex-grow">
                            <ul className="text-sm space-y-2 text-left">
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>Helps pay Original Medicare costs</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>Standardized plans make comparison easy</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                <span>Use with any doctor that accepts Medicare</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <X className="h-4 w-4 text-red-500 mt-0.5" />
                                <span>Additional monthly premium</span>
                              </li>
                            </ul>
                          </div>
                          <Button className="mt-4" variant="outline" asChild>
                            <Link href="/benefits/medicare/supplements">Learn More</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="detailed" className="pt-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[250px]">Feature</TableHead>
                          <TableHead>Original Medicare</TableHead>
                          <TableHead>Medicare Advantage</TableHead>
                          <TableHead>Medicare Supplement</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Monthly Premium</TableCell>
                          <TableCell>
                            Part A: $0 for most
                            <br />
                            Part B: $164.90 (2023)
                          </TableCell>
                          <TableCell>
                            Part B premium plus
                            <br />
                            $0-$200+ plan premium
                          </TableCell>
                          <TableCell>
                            Part B premium plus
                            <br />
                            $50-$300+ supplement premium
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Doctor Choice</TableCell>
                          <TableCell>Any that accepts Medicare</TableCell>
                          <TableCell>Network providers</TableCell>
                          <TableCell>Any that accepts Medicare</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Referrals</TableCell>
                          <TableCell>Not required</TableCell>
                          <TableCell>Often required</TableCell>
                          <TableCell>Not required</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Prescription Drugs</TableCell>
                          <TableCell>Requires separate Part D plan</TableCell>
                          <TableCell>Usually included</TableCell>
                          <TableCell>Requires separate Part D plan</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Out-of-Pocket Maximum</TableCell>
                          <TableCell>No limit</TableCell>
                          <TableCell>$8,300 or less (2023)</TableCell>
                          <TableCell>Varies by plan</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Extra Benefits</TableCell>
                          <TableCell>None</TableCell>
                          <TableCell>May include vision, dental, hearing, fitness, transportation</TableCell>
                          <TableCell>None</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Travel Coverage</TableCell>
                          <TableCell>Limited coverage outside US</TableCell>
                          <TableCell>Limited coverage outside US</TableCell>
                          <TableCell>Some plans cover emergency care outside US</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Eligibility & Enrollment</CardTitle>
                <CardDescription>Key information about who qualifies and how to sign up</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Who is eligible?</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>People 65 or older</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>
                        People under 65 with certain disabilities who receive Social Security Disability Insurance
                        (SSDI) for 24 months
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>People with End-Stage Renal Disease (ESRD) or Amyotrophic Lateral Sclerosis (ALS)</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-medium mb-2">When to enroll</h3>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h4 className="font-medium text-sm">Initial Enrollment Period</h4>
                      <p className="text-sm">
                        7-month period: 3 months before your 65th birthday month, your birthday month, and 3 months
                        after
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <h4 className="font-medium text-sm">General Enrollment Period</h4>
                      <p className="text-sm">January 1 - March 31 each year (if you missed Initial Enrollment)</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <h4 className="font-medium text-sm">Special Enrollment Period</h4>
                      <p className="text-sm">
                        Available in certain situations (e.g., if you're covered under a group health plan)
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">How to apply</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mt-0.5">
                        1
                      </div>
                      <span>
                        Apply online at{" "}
                        <a
                          href="https://www.ssa.gov/benefits/medicare/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          Social Security
                        </a>
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mt-0.5">
                        2
                      </div>
                      <span>Call Social Security at 1-800-772-1213</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium mt-0.5">
                        3
                      </div>
                      <span>Visit your local Social Security office</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild>
                  <Link href="/tools/wizards/medicare-enrollment">Start Enrollment Wizard</Link>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Costs & Coverage</CardTitle>
                <CardDescription>What Medicare covers and what you'll pay</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Part A (Hospital Insurance)</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium mb-2">What it covers:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Hospital stays</li>
                          <li>• Skilled nursing facility care</li>
                          <li>• Home health care</li>
                          <li>• Hospice care</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">What you pay:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• $0 premium for most people</li>
                          <li>• $1,600 deductible per benefit period (2023)</li>
                          <li>• $0 for first 60 days in hospital</li>
                          <li>• $400/day for days 61-90</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Part B (Medical Insurance)</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium mb-2">What it covers:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Doctor visits</li>
                          <li>• Outpatient care</li>
                          <li>• Preventive services</li>
                          <li>• Medical equipment</li>
                          <li>• Lab tests</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">What you pay:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• $164.90/month premium (2023 standard)</li>
                          <li>• $226 annual deductible (2023)</li>
                          <li>• 20% of Medicare-approved amount</li>
                          <li>• No out-of-pocket maximum</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Part D (Prescription Drug Coverage)</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium mb-2">What it covers:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Prescription medications</li>
                          <li>• Some vaccines</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">What you pay:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Monthly premium varies by plan</li>
                          <li>• Annual deductible up to $505 (2023)</li>
                          <li>• Copays or coinsurance for medications</li>
                          <li>• Coverage gap ("donut hole")</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/tools/calculators/medicare-costs">Estimate Your Costs</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Take Action</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start" asChild>
                  <Link href="/tools/wizards/medicare-enrollment">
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
                      className="h-4 w-4 mr-2"
                    >
                      <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
                      <path d="m8 12 3 3 6-6" />
                    </svg>
                    Start Enrollment Wizard
                  </Link>
                </Button>
                <Button className="w-full justify-start" variant="outline" asChild>
                  <Link href="/tools/compare/medicare-plans">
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
                      className="h-4 w-4 mr-2"
                    >
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                    Compare Medicare Plans
                  </Link>
                </Button>
                <Button className="w-full justify-start" variant="outline" asChild>
                  <Link href="/tools/calculators/medicare-costs">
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
                      className="h-4 w-4 mr-2"
                    >
                      <rect width="16" height="20" x="4" y="2" rx="2" />
                      <line x1="8" x2="16" y1="6" y2="6" />
                      <line x1="16" x2="16" y1="14" y2="18" />
                      <path d="M16 10h.01" />
                      <path d="M12 10h.01" />
                      <path d="M8 10h.01" />
                      <path d="M12 14h.01" />
                      <path d="M8 14h.01" />
                      <path d="M12 18h.01" />
                      <path d="M8 18h.01" />
                    </svg>
                    Calculate Your Costs
                  </Link>
                </Button>
                <Button className="w-full justify-start" variant="outline" asChild>
                  <a href="https://www.medicare.gov/plan-compare/" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Find Plans on Medicare.gov
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Common Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">When should I sign up for Medicare?</h3>
                  <p className="text-sm text-muted-foreground">
                    Most people should sign up during their Initial Enrollment Period around their 65th birthday to
                    avoid late enrollment penalties.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Do I need Medicare if I have other insurance?</h3>
                  <p className="text-sm text-muted-foreground">
                    It depends on your situation. If you have employer coverage, you may be able to delay enrollment
                    without penalty.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">What's the difference between Medicare and Medicaid?</h3>
                  <p className="text-sm text-muted-foreground">
                    Medicare is primarily for people 65+ regardless of income. Medicaid is for people with limited
                    income and resources.
                  </p>
                </div>
                <Link
                  href="/guides/medicare-faq"
                  className="text-sm font-medium text-teal-600 hover:underline block mt-4"
                >
                  View all Medicare FAQs
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Related Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link
                  href="/benefits/medicaid"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100"
                >
                  <span className="font-medium">Medicaid</span>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
                <Link
                  href="/benefits/medicare-savings-programs"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100"
                >
                  <span className="font-medium">Medicare Savings Programs</span>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
                <Link
                  href="/benefits/extra-help"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100"
                >
                  <span className="font-medium">Extra Help (LIS)</span>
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
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Get free, personalized Medicare counseling from your State Health Insurance Assistance Program (SHIP).
                </p>
                <Button className="w-full" variant="outline" asChild>
                  <a href="https://www.shiphelp.org/" target="_blank" rel="noopener noreferrer">
                    Find Your Local SHIP
                  </a>
                </Button>
                <div className="text-sm text-muted-foreground pt-2">
                  <p>Or call Medicare directly:</p>
                  <p className="font-medium">1-800-MEDICARE (1-800-633-4227)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t bg-slate-50">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} ElderWise. All rights reserved.</p>
            <p className="mt-2">Data sourced from Medicare.gov and CMS.gov. Last updated: May 12, 2024</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
