import Link from "next/link"
import { ArrowLeft, ListChecks, Printer, Bookmark, Share2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function MedicareEnrollmentPage() {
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
              <BreadcrumbLink href="/guides">Guides</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/categories/healthcare">Healthcare</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/guides/medicare-enrollment">Medicare Enrollment</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link href="/guides" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Guides</span>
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
                <ListChecks className="h-5 w-5 text-teal-600" />
                <span className="text-sm text-muted-foreground">Step-by-Step Guide</span>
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

            <h1 className="text-3xl font-bold mb-4">Medicare Enrollment: Step-by-Step Guide</h1>
            <p className="text-lg text-muted-foreground mb-8">
              A comprehensive walkthrough of the Medicare enrollment process to ensure you don't miss important
              deadlines or coverage options.
            </p>

            <Separator className="my-6" />

            <div className="prose max-w-none">
              <div className="bg-teal-50 p-6 rounded-lg mb-8">
                <h3 className="font-bold mb-2">Before You Begin</h3>
                <p className="text-sm">
                  This guide outlines the complete Medicare enrollment process. Each step includes specific actions to
                  take, documents you'll need, and important deadlines to meet. You can save your progress and return
                  anytime.
                </p>
              </div>

              <h2 className="flex items-center gap-2">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  1
                </span>
                Check Your Eligibility
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> 3-6 months before you turn 65
                </p>
                <p>
                  Before starting the enrollment process, confirm you're eligible for Medicare. Most people qualify for
                  premium-free Part A if they or their spouse paid Medicare taxes while working for at least 10 years.
                </p>
                <p>
                  <strong>You're eligible for Medicare if:</strong>
                </p>
                <ul>
                  <li>You're 65 or older</li>
                  <li>You're under 65 with certain disabilities</li>
                  <li>You have End-Stage Renal Disease (ESRD) or ALS</li>
                </ul>
                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">What you'll need:</h4>
                  <ul className="text-sm">
                    <li>Social Security Number</li>
                    <li>Date of birth</li>
                    <li>Employment history information</li>
                  </ul>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <CheckCircle2 className="h-5 w-5 text-teal-600" />
                  <span className="text-sm font-medium">
                    Check your eligibility on the{" "}
                    <a
                      href="https://www.medicare.gov/eligibilitypremiumcalc/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Medicare Eligibility Tool
                    </a>
                  </span>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  2
                </span>
                Understand Enrollment Periods
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> 3-6 months before you turn 65
                </p>
                <p>
                  There are specific time frames when you can sign up for Medicare. Missing these periods may result in
                  late enrollment penalties and gaps in coverage.
                </p>
                <ul>
                  <li>
                    <p>
                      <strong>Initial Enrollment Period (IEP):</strong> 7-month period that includes:
                    </p>
                    <ul>
                      <li>3 months before the month you turn 65</li>
                      <li>The month you turn 65</li>
                      <li>3 months after the month you turn 65</li>
                    </ul>
                  </li>
                  <li>
                    <p>
                      <strong>General Enrollment Period:</strong> January 1 - March 31 each year if you missed your IEP
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Special Enrollment Period:</strong> Available in certain situations like if you're covered
                      under a group health plan
                    </p>
                  </li>
                </ul>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                  <p className="text-sm font-medium">
                    <strong>Important:</strong> To avoid late enrollment penalties, sign up during your Initial
                    Enrollment Period unless you qualify for a Special Enrollment Period.
                  </p>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  3
                </span>
                Decide What Coverage You Need
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> 2-3 months before enrollment
                </p>
                <p>
                  You'll need to choose between Original Medicare (Parts A & B) or Medicare Advantage (Part C), and
                  decide if you need prescription drug coverage (Part D) or a Medigap policy.
                </p>

                <h4 className="font-bold mt-4 mb-2">Option 1: Original Medicare</h4>
                <ul>
                  <li>Part A (Hospital Insurance)</li>
                  <li>Part B (Medical Insurance)</li>
                  <li>Optional: Part D (Prescription Drug Coverage)</li>
                  <li>Optional: Medigap (Medicare Supplement Insurance)</li>
                </ul>

                <h4 className="font-bold mt-4 mb-2">Option 2: Medicare Advantage (Part C)</h4>
                <ul>
                  <li>Combines Part A & B coverage</li>
                  <li>Usually includes Part D</li>
                  <li>May offer additional benefits (vision, dental, etc.)</li>
                  <li>Note: You cannot purchase Medigap with Medicare Advantage</li>
                </ul>

                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">Before deciding, consider:</h4>
                  <ul className="text-sm">
                    <li>Your current health status and medications</li>
                    <li>Whether your doctors accept Medicare/are in-network</li>
                    <li>Your budget for premiums, deductibles, and out-of-pocket costs</li>
                    <li>If you travel frequently</li>
                    <li>If you have other health coverage (e.g., employer, VA benefits)</li>
                  </ul>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <CheckCircle2 className="h-5 w-5 text-teal-600" />
                  <span className="text-sm font-medium">
                    Use the{" "}
                    <a
                      href="https://www.medicare.gov/plan-compare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Medicare Plan Finder
                    </a>{" "}
                    to compare options in your area
                  </span>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  4
                </span>
                Enroll in Medicare Parts A & B
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> During your Initial Enrollment Period
                </p>
                <p>
                  If you're already receiving Social Security benefits, you'll be automatically enrolled in Parts A & B.
                  Otherwise, you'll need to apply.
                </p>

                <h4 className="font-bold mt-4 mb-2">How to apply:</h4>
                <ul>
                  <li>
                    <strong>Online:</strong> Apply through the{" "}
                    <a
                      href="https://www.ssa.gov/benefits/medicare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Social Security website
                    </a>{" "}
                    (fastest method)
                  </li>
                  <li>
                    <strong>By phone:</strong> Call Social Security at 1-800-772-1213
                  </li>
                  <li>
                    <strong>In person:</strong> Visit your local Social Security office (appointment recommended)
                  </li>
                </ul>

                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">What you'll need:</h4>
                  <ul className="text-sm">
                    <li>Social Security Number</li>
                    <li>Birth certificate or proof of citizenship/legal residency</li>
                    <li>W-2 forms or tax returns for the previous year</li>
                    <li>
                      If you're still working and have employer coverage, a letter from your employer describing your
                      coverage
                    </li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                  <p className="text-sm font-medium">
                    <strong>Important:</strong> If you're still working and covered by an employer plan, you may be able
                    to delay enrolling in Part B without penalty. Consult with your benefits administrator.
                  </p>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  5
                </span>
                Consider Prescription Drug Coverage (Part D)
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> During your Initial Enrollment Period or Annual Enrollment Period
                  (Oct 15-Dec 7)
                </p>
                <p>
                  If you choose Original Medicare and need prescription drug coverage, you'll need to join a Medicare
                  Part D plan. If you go with Medicare Advantage, check if drug coverage is included in your plan.
                </p>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                  <p className="text-sm font-medium">
                    <strong>Important:</strong> Even if you don't currently use prescription medications, consider
                    enrolling in a low-cost Part D plan to avoid future penalties.
                  </p>
                </div>

                <h4 className="font-bold mt-4 mb-2">How to enroll in Part D:</h4>
                <ul>
                  <li>
                    Use the{" "}
                    <a
                      href="https://www.medicare.gov/plan-compare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Medicare Plan Finder
                    </a>{" "}
                    to compare available plans in your area
                  </li>
                  <li>Check if your medications are covered in the plan's formulary</li>
                  <li>Enroll directly through Medicare's website or by calling 1-800-MEDICARE</li>
                </ul>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  6
                </span>
                Consider Medigap (Medicare Supplement Insurance)
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> Within 6 months of enrolling in Medicare Part B
                </p>
                <p>
                  If you choose Original Medicare, a Medigap policy can help cover some of the out-of-pocket costs like
                  copayments, coinsurance, and deductibles.
                </p>

                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">Key points about Medigap:</h4>
                  <ul className="text-sm">
                    <li>Medigap policies are standardized and labeled with letters (A through N)</li>
                    <li>All policies with the same letter offer the same benefits, regardless of insurance company</li>
                    <li>Prices can vary between companies for the same coverage</li>
                    <li>You cannot have both Medigap and Medicare Advantage</li>
                  </ul>
                </div>

                <h4 className="font-bold mt-4 mb-2">How to get Medigap:</h4>
                <ol>
                  <li>Determine which Medigap benefits you need</li>
                  <li>
                    Use the{" "}
                    <a
                      href="https://www.medicare.gov/medigap-supplemental-insurance-plans/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Medigap Policy Search
                    </a>{" "}
                    to find and compare policies in your area
                  </li>
                  <li>Contact the insurance companies directly to apply</li>
                </ol>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                  <p className="text-sm font-medium">
                    <strong>Important:</strong> The best time to buy a Medigap policy is during your 6-month Medigap
                    Open Enrollment Period. During this period, you can buy any Medigap policy at the same price a
                    person in good health would pay, even if you have health problems.
                  </p>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  7
                </span>
                Receive and Review Your Medicare Card
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> After enrollment is processed
                </p>
                <p>
                  Once enrolled, you'll receive your red, white, and blue Medicare card in the mail. This typically
                  takes about 3-4 weeks after applying.
                </p>

                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">When you receive your card:</h4>
                  <ul className="text-sm">
                    <li>Verify that all information is correct</li>
                    <li>Make a copy for your records</li>
                    <li>Keep it in a safe place</li>
                    <li>Bring it to all medical appointments</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                  <p className="text-sm font-medium">
                    <strong>Important:</strong> If you don't receive your card within 30 days of applying, call
                    1-800-MEDICARE (1-800-633-4227).
                  </p>
                </div>
              </div>

              <h2 className="flex items-center gap-2 mt-8">
                <span className="flex items-center justify-center bg-teal-600 text-white rounded-full w-8 h-8 text-sm font-bold">
                  8
                </span>
                Set Up Your Medicare Account Online
              </h2>
              <div className="pl-10">
                <p>
                  <strong>When to complete:</strong> After receiving your Medicare card
                </p>
                <p>
                  Create a secure Medicare account online to access personalized information and manage your benefits.
                </p>

                <h4 className="font-bold mt-4 mb-2">How to set up your account:</h4>
                <ol>
                  <li>
                    Go to{" "}
                    <a
                      href="https://www.medicare.gov/account/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Medicare.gov
                    </a>
                  </li>
                  <li>Select "Create Account"</li>
                  <li>Complete the required information using details from your Medicare card</li>
                  <li>Create a username and password</li>
                  <li>Set up security questions</li>
                </ol>

                <div className="bg-slate-100 p-4 rounded-lg my-4">
                  <h4 className="font-bold text-sm mb-2">With your Medicare account, you can:</h4>
                  <ul className="text-sm">
                    <li>View and print a copy of your Medicare card</li>
                    <li>See your Medicare status and eligibility information</li>
                    <li>Manage your personal information</li>
                    <li>View claims information</li>
                    <li>Access your Medicare Summary Notices (MSNs)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-teal-50 p-6 rounded-lg my-8">
                <h3 className="font-bold mb-2">Congratulations!</h3>
                <p className="mb-4">
                  You've completed the Medicare enrollment process. Remember to review your coverage options annually
                  during the Open Enrollment Period (October 15 - December 7) to ensure you have the most appropriate
                  coverage for your needs.
                </p>
                <p className="text-sm">
                  <strong>Need more information?</strong> Learn more about your coverage options in our{" "}
                  <Link href="/topics/medicare-options" className="text-teal-600 hover:underline">
                    Understanding Medicare Options
                  </Link>{" "}
                  article.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Your Progress</h3>
                <Progress value={0} className="h-2 mb-6" />
                <p className="text-sm text-muted-foreground mb-6">
                  Track your progress through this guide by marking steps as complete.
                </p>
                <Button className="w-full">Start Tracking Progress</Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Important Dates</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm">Initial Enrollment Period</h4>
                    <p className="text-sm text-muted-foreground">
                      7-month period including 3 months before, the month of, and 3 months after your 65th birthday
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">General Enrollment Period</h4>
                    <p className="text-sm text-muted-foreground">January 1 - March 31 each year</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Medicare Advantage Open Enrollment</h4>
                    <p className="text-sm text-muted-foreground">January 1 - March 31 each year</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Open Enrollment Period</h4>
                    <p className="text-sm text-muted-foreground">October 15 - December 7 each year</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get personalized assistance with your Medicare enrollment questions:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span>Call Medicare: 1-800-MEDICARE (1-800-633-4227)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>Contact Social Security: 1-800-772-1213</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <a
                      href="https://www.shiphelp.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Find your State Health Insurance Assistance Program (SHIP)
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Related Guides</h3>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/guides/medicaid-application"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      Applying for Medicaid: Step-by-Step
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/medicare-coverage-appeals"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      How to Appeal a Medicare Coverage Decision
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/medicare-prescription-costs"
                      className="text-teal-600 hover:underline hover:text-teal-700"
                    >
                      Lowering Your Medicare Prescription Costs
                    </Link>
                  </li>
                </ul>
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
