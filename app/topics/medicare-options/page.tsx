import Link from "next/link"
import { ArrowLeft, FileText, Printer, Bookmark, Share2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function MedicareOptionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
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
            <Link href="/topics" className="text-sm font-medium hover:underline">
              Topics
            </Link>
            <Link href="/guides" className="text-sm font-medium hover:underline">
              Step-by-Step Guides
            </Link>
            <Link href="/resources" className="text-sm font-medium hover:underline">
              Resources
            </Link>
            <Link href="/about" className="text-sm font-medium hover:underline">
              About
            </Link>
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
      <main className="flex-1 container px-4 py-8">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/topics">Topics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/categories/healthcare">Healthcare</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/topics/medicare-options">Medicare Options</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link href="/topics" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Topics</span>
          </Link>
        </Button>

        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <div className="flex items-start gap-2 mb-4">
              <Badge variant="outline" className="text-xs">
                Healthcare
              </Badge>
              <Badge variant="outline" className="text-xs">
                Insurance
              </Badge>
            </div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-teal-600" />
                <span className="text-sm text-muted-foreground">Article</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" title="Print">
                  <Printer className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Bookmark">
                  <Bookmark className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Share">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-4">Understanding Medicare Options</h1>
            <p className="text-lg text-muted-foreground mb-8">
              A comprehensive guide to understanding the different Medicare plans and what they cover.
            </p>

            <Separator className="my-6" />

            <div className="prose max-w-none">
              <h2>What is Medicare?</h2>
              <p>
                Medicare is the federal health insurance program for people who are 65 or older, certain younger people
                with disabilities, and people with End-Stage Renal Disease. Different parts of Medicare cover specific
                services.
              </p>

              <h2>Medicare Part A (Hospital Insurance)</h2>
              <p>
                Medicare Part A covers inpatient hospital stays, care in a skilled nursing facility, hospice care, and
                some home health care. Most people don't pay a premium for Part A because they or their spouse paid
                Medicare taxes while working.
              </p>
              <p>
                <strong>What it covers:</strong>
              </p>
              <ul>
                <li>Hospital care</li>
                <li>Skilled nursing facility care</li>
                <li>Nursing home care (as long as custodial care isn't the only care needed)</li>
                <li>Hospice</li>
                <li>Home health services</li>
              </ul>

              <h2>Medicare Part B (Medical Insurance)</h2>
              <p>
                Part B covers certain doctors' services, outpatient care, medical supplies, and preventive services.
                Most people pay a standard monthly premium for Part B.
              </p>
              <p>
                <strong>What it covers:</strong>
              </p>
              <ul>
                <li>Doctor visits</li>
                <li>Outpatient care</li>
                <li>Preventive services</li>
                <li>Clinical research</li>
                <li>Ambulance services</li>
                <li>Durable medical equipment</li>
                <li>Mental health services</li>
                <li>Limited outpatient prescription drugs</li>
              </ul>

              <h2>Medicare Part C (Medicare Advantage)</h2>
              <p>
                Medicare Advantage is an alternative to Original Medicare (Parts A and B) offered by private companies
                approved by Medicare. These plans often include Part D drug coverage and may offer extra benefits that
                Original Medicare doesn't cover.
              </p>
              <p>
                <strong>What it covers:</strong>
              </p>
              <ul>
                <li>All Part A and Part B services (except hospice care)</li>
                <li>Usually includes prescription drug coverage</li>
                <li>May include additional benefits like vision, hearing, and dental</li>
                <li>May include wellness programs</li>
              </ul>
              <p>
                <strong>Types of Medicare Advantage plans:</strong>
              </p>
              <ul>
                <li>Health Maintenance Organization (HMO) plans</li>
                <li>Preferred Provider Organization (PPO) plans</li>
                <li>Private Fee-for-Service (PFFS) plans</li>
                <li>Special Needs Plans (SNPs)</li>
                <li>HMO Point of Service (HMOPOS) plans</li>
                <li>Medical Savings Account (MSA) plans</li>
              </ul>

              <h2>Medicare Part D (Prescription Drug Coverage)</h2>
              <p>
                Part D adds prescription drug coverage to Original Medicare and some Medicare Advantage Plans. These
                plans are offered by private companies approved by Medicare.
              </p>
              <p>
                <strong>What it covers:</strong>
              </p>
              <ul>
                <li>Prescription medications</li>
                <li>Recommended vaccines (like the shingles vaccine)</li>
              </ul>

              <h2>Medicare Supplement Insurance (Medigap)</h2>
              <p>
                Medigap is private insurance that helps pay some of the health care costs that Original Medicare doesn't
                cover (like copayments, coinsurance, and deductibles). Policies are standardized and identified by
                letters A through N.
              </p>
              <p>
                <strong>What it covers:</strong>
              </p>
              <ul>
                <li>Medicare Part A coinsurance and hospital costs</li>
                <li>Medicare Part B coinsurance or copayment</li>
                <li>Blood (first 3 pints)</li>
                <li>Part A hospice care coinsurance or copayment</li>
                <li>Skilled nursing facility care coinsurance</li>
                <li>Part A deductible (some plans)</li>
                <li>Part B deductible (some plans)</li>
                <li>Part B excess charges (some plans)</li>
                <li>Foreign travel emergency (some plans)</li>
              </ul>

              <h2>Comparing Your Options</h2>
              <p>When choosing between Original Medicare and Medicare Advantage, consider:</p>
              <ul>
                <li>
                  <strong>Cost:</strong> Premiums, deductibles, copays, and coinsurance
                </li>
                <li>
                  <strong>Coverage:</strong> Services and benefits included
                </li>
                <li>
                  <strong>Doctor choice:</strong> Network restrictions
                </li>
                <li>
                  <strong>Quality of care:</strong> Ratings and reviews
                </li>
                <li>
                  <strong>Convenience:</strong> Location and travel considerations
                </li>
                <li>
                  <strong>Prescription needs:</strong> Drug formularies and coverage
                </li>
              </ul>

              <div className="bg-teal-50 p-6 rounded-lg my-8">
                <h3 className="font-bold mb-2">Ready to take action?</h3>
                <p className="mb-4">Follow our step-by-step guide to enrolling in Medicare:</p>
                <Button asChild>
                  <Link href="/guides/medicare-enrollment">Medicare Enrollment Guide</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Related Topics</h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/topics/medicaid-eligibility"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      Medicaid Eligibility for Seniors
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/topics/medicare-medicaid-dual"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      Medicare-Medicaid Dual Eligibility
                    </Link>
                  </li>
                  <li>
                    <Link href="/topics/medicare-costs" className="text-teal-600 hover:underline hover:text-teal-700">
                      Understanding Medicare Costs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/topics/prescription-assistance"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      Prescription Drug Assistance Programs
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Helpful Resources</h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="https://www.medicare.gov"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-teal-600 hover:underline hover:text-teal-700"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Official Medicare Website</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.medicareinteractive.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-teal-600 hover:underline hover:text-teal-700"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Medicare Interactive</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.ssa.gov/medicare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-teal-600 hover:underline hover:text-teal-700"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Social Security Medicare Information</span>
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact your State Health Insurance Assistance Program (SHIP) for free personalized Medicare
                  counseling:
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <a href="https://www.shiphelp.org/" target="_blank" rel="noopener noreferrer">
                    Find Your Local SHIP
                  </a>
                </Button>
              </CardContent>
            </Card>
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
