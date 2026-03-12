"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Circle, ChevronDown, ChevronUp, Download, Printer, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function MedicaidWorkflowPage() {
  const searchParams = useSearchParams()
  const relationship = searchParams.get("relationship") || "parent"
  const state = searchParams.get("state") || "NY"
  const stage = searchParams.get("stage") || "researching"
  const situation = searchParams.get("situation") || "nursing"

  const [currentStep, setCurrentStep] = useState(1)
  const [expandedStep, setExpandedStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState([])
  const [showAllSteps, setShowAllSteps] = useState(false)

  // Determine the total number of steps based on the situation
  const totalSteps = situation === "nursing" ? 8 : 6

  // Calculate progress percentage
  const progressPercentage = (completedSteps.length / totalSteps) * 100

  // Toggle step completion
  const toggleStepCompletion = (stepNumber) => {
    if (completedSteps.includes(stepNumber)) {
      setCompletedSteps(completedSteps.filter((step) => step !== stepNumber))
    } else {
      setCompletedSteps([...completedSteps, stepNumber])
    }
  }

  // Move to the next step
  const goToNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      setExpandedStep(currentStep + 1)
      window.scrollTo(0, 0)
    }
  }

  // Move to the previous step
  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setExpandedStep(currentStep - 1)
      window.scrollTo(0, 0)
    }
  }

  // Get the relationship text
  const getRelationshipText = () => {
    switch (relationship) {
      case "parent":
        return "your parent"
      case "spouse":
        return "your spouse"
      case "self":
        return "yourself"
      default:
        return "the applicant"
    }
  }

  // Get state name from abbreviation
  const getStateName = (abbr) => {
    const states = {
      AL: "Alabama",
      AK: "Alaska",
      AZ: "Arizona",
      AR: "Arkansas",
      CA: "California",
      CO: "Colorado",
      CT: "Connecticut",
      DE: "Delaware",
      FL: "Florida",
      GA: "Georgia",
      HI: "Hawaii",
      ID: "Idaho",
      IL: "Illinois",
      IN: "Indiana",
      IA: "Iowa",
      KS: "Kansas",
      KY: "Kentucky",
      LA: "Louisiana",
      ME: "Maine",
      MD: "Maryland",
      MA: "Massachusetts",
      MI: "Michigan",
      MN: "Minnesota",
      MS: "Mississippi",
      MO: "Missouri",
      MT: "Montana",
      NE: "Nebraska",
      NV: "Nevada",
      NH: "New Hampshire",
      NJ: "New Jersey",
      NM: "New Mexico",
      NY: "New York",
      NC: "North Carolina",
      ND: "North Dakota",
      OH: "Ohio",
      OK: "Oklahoma",
      OR: "Oregon",
      PA: "Pennsylvania",
      RI: "Rhode Island",
      SC: "South Carolina",
      SD: "South Dakota",
      TN: "Tennessee",
      TX: "Texas",
      UT: "Utah",
      VT: "Vermont",
      VA: "Virginia",
      WA: "Washington",
      WV: "West Virginia",
      WI: "Wisconsin",
      WY: "Wyoming",
      DC: "District of Columbia",
    }
    return states[abbr] || abbr
  }

  // Determine the starting step based on the stage
  useEffect(() => {
    switch (stage) {
      case "researching":
        setCurrentStep(1)
        setExpandedStep(1)
        break
      case "eligibility":
        setCurrentStep(2)
        setExpandedStep(2)
        setCompletedSteps([1])
        break
      case "gathering":
        setCurrentStep(3)
        setExpandedStep(3)
        setCompletedSteps([1, 2])
        break
      case "submitted":
        setCurrentStep(5)
        setExpandedStep(5)
        setCompletedSteps([1, 2, 3, 4])
        break
      case "denied":
        setCurrentStep(6)
        setExpandedStep(6)
        setCompletedSteps([1, 2, 3, 4, 5])
        break
      default:
        setCurrentStep(1)
        setExpandedStep(1)
    }
  }, [stage])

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
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-1">
              <Printer className="h-4 w-4" />
              <span className="hidden md:inline">Print</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1">
              <Download className="h-4 w-4" />
              <span className="hidden md:inline">Save</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="bg-teal-50 border-b">
        <div className="container px-4 py-6">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/" className="flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Medicaid Application Workflow</h1>
              <p className="text-muted-foreground">
                A step-by-step guide to applying for Medicaid for {getRelationshipText()} in {getStateName(state)}
              </p>
            </div>

            <div>
              <Badge variant="outline" className="bg-white">
                {situation === "nursing"
                  ? "Nursing Home / Long-term Care"
                  : situation === "home"
                    ? "Home & Community Services"
                    : situation === "disability"
                      ? "Disability Coverage"
                      : "General Healthcare"}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container px-4 py-8">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Your Progress</CardTitle>
                  <span className="text-sm text-muted-foreground">
                    {completedSteps.length} of {totalSteps} steps completed
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Step 1: Understand Medicaid Basics */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 1 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 1 ? null : 1)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(1) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 1 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 1: Understand Medicaid Basics</h3>
                        <p className="text-sm text-muted-foreground">
                          Learn about Medicaid eligibility and coverage options
                        </p>
                      </div>
                      <div>
                        {expandedStep === 1 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 1 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>What is Medicaid?</h4>
                          <p>
                            Medicaid is a joint federal and state program that provides health coverage to eligible
                            low-income adults, children, pregnant women, elderly adults, and people with disabilities.
                          </p>

                          <h4>Key things to know about Medicaid in {getStateName(state)}:</h4>
                          <ul>
                            <li>
                              <strong>Income and asset limits</strong> determine eligibility and vary based on the type
                              of coverage needed
                            </li>
                            <li>
                              <strong>Long-term care coverage</strong> includes nursing home care and home and
                              community-based services
                            </li>
                            <li>
                              <strong>Look-back period</strong> of 5 years for asset transfers when applying for
                              long-term care
                            </li>
                            <li>
                              <strong>Estate recovery</strong> may apply after the Medicaid recipient passes away
                            </li>
                          </ul>

                          <div className="bg-blue-50 p-3 rounded-md my-4">
                            <h4 className="text-blue-800 mt-0">Important Resources:</h4>
                            <ul className="mt-2">
                              <li>
                                <a
                                  href={`https://www.medicaid.gov/state-overviews/stateprofile.html?state=${state.toLowerCase()}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>{getStateName(state)} Medicaid Program Overview</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  href={`https://www.medicaid.gov/medicaid/eligibility/index.html`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>Medicaid Eligibility Overview</span>
                                </a>
                              </li>
                            </ul>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step1-complete"
                              checked={completedSteps.includes(1)}
                              onCheckedChange={() => toggleStepCompletion(1)}
                            />
                            <Label htmlFor="step1-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 2: Check Eligibility */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 2 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 2 ? null : 2)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(2) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 2 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 2: Check Eligibility</h3>
                        <p className="text-sm text-muted-foreground">
                          Determine if {getRelationshipText()} qualifies for Medicaid
                        </p>
                      </div>
                      <div>
                        {expandedStep === 2 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 2 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>
                            Eligibility Requirements for{" "}
                            {situation === "nursing" ? "Nursing Home Medicaid" : "Medicaid"} in {getStateName(state)}:
                          </h4>

                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="income">
                              <AccordionTrigger>Income Limits</AccordionTrigger>
                              <AccordionContent>
                                {situation === "nursing" ? (
                                  <div>
                                    <p>
                                      For Nursing Home Medicaid in {getStateName(state)}, the monthly income limit is:
                                    </p>
                                    <ul>
                                      <li>Individual: $2,742 per month (2023)</li>
                                      <li>Married couple (both applying): $5,484 per month (2023)</li>
                                    </ul>
                                    <p className="text-sm text-muted-foreground">
                                      Note: Some states have "medically needy" programs that allow individuals to
                                      qualify even if their income exceeds these limits.
                                    </p>
                                  </div>
                                ) : (
                                  <div>
                                    <p>For regular Medicaid in {getStateName(state)}, the monthly income limit is:</p>
                                    <ul>
                                      <li>Individual: $1,677 per month (138% FPL, 2023)</li>
                                      <li>Married couple: $2,268 per month (138% FPL, 2023)</li>
                                    </ul>
                                    <p className="text-sm text-muted-foreground">
                                      Income limits may be higher for pregnant women, children, and individuals with
                                      disabilities.
                                    </p>
                                  </div>
                                )}
                              </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="assets">
                              <AccordionTrigger>Asset Limits</AccordionTrigger>
                              <AccordionContent>
                                {situation === "nursing" ? (
                                  <div>
                                    <p>For Nursing Home Medicaid in {getStateName(state)}, the asset limits are:</p>
                                    <ul>
                                      <li>Individual: $2,000 in countable assets</li>
                                      <li>
                                        Married couple (one applying): Up to $148,620 for the non-applicant spouse
                                        (2023)
                                      </li>
                                    </ul>
                                    <p className="font-medium">Exempt (non-countable) assets typically include:</p>
                                    <ul>
                                      <li>Primary residence (with equity limits)</li>
                                      <li>One vehicle</li>
                                      <li>Personal belongings and household items</li>
                                      <li>Burial plots and certain burial funds</li>
                                      <li>Life insurance with limited cash value</li>
                                    </ul>
                                  </div>
                                ) : (
                                  <div>
                                    <p>For regular Medicaid in {getStateName(state)}, the asset limits are:</p>
                                    <ul>
                                      <li>Individual: $2,000 in countable assets</li>
                                      <li>Married couple: $3,000 in countable assets</li>
                                    </ul>
                                    <p className="text-sm text-muted-foreground">
                                      Some Medicaid programs in {getStateName(state)} may not have asset limits.
                                    </p>
                                  </div>
                                )}
                              </AccordionContent>
                            </AccordionItem>

                            {situation === "nursing" && (
                              <AccordionItem value="lookback">
                                <AccordionTrigger>Look-Back Period</AccordionTrigger>
                                <AccordionContent>
                                  <p>
                                    When applying for Nursing Home Medicaid, there is a 5-year "look-back period" where
                                    Medicaid reviews all financial transactions.
                                  </p>
                                  <p>
                                    Gifts or transfers of assets for less than fair market value during this period may
                                    result in a penalty period of Medicaid ineligibility.
                                  </p>
                                  <div className="bg-yellow-50 p-3 rounded-md my-2">
                                    <p className="text-yellow-800 font-medium">Important:</p>
                                    <p className="text-sm">
                                      If {getRelationshipText()} has made any asset transfers in the past 5 years,
                                      consult with an elder law attorney before applying.
                                    </p>
                                  </div>
                                </AccordionContent>
                              </AccordionItem>
                            )}

                            <AccordionItem value="functional">
                              <AccordionTrigger>Functional Requirements</AccordionTrigger>
                              <AccordionContent>
                                {situation === "nursing" ? (
                                  <div>
                                    <p>For Nursing Home Medicaid, the applicant must:</p>
                                    <ul>
                                      <li>Require a "nursing facility level of care" as determined by an assessment</li>
                                      <li>
                                        Need assistance with Activities of Daily Living (ADLs) such as bathing,
                                        dressing, transferring, toileting, eating
                                      </li>
                                    </ul>
                                  </div>
                                ) : situation === "home" ? (
                                  <div>
                                    <p>For Home and Community-Based Services, the applicant must:</p>
                                    <ul>
                                      <li>Require assistance with Activities of Daily Living (ADLs)</li>
                                      <li>
                                        Meet the level of care criteria but be able to safely remain at home with
                                        support
                                      </li>
                                    </ul>
                                  </div>
                                ) : (
                                  <div>
                                    <p>For general Medicaid, functional requirements typically include:</p>
                                    <ul>
                                      <li>Age 65+ OR</li>
                                      <li>Blind or disabled OR</li>
                                      <li>Parent/caretaker of dependent children OR</li>
                                      <li>Pregnant OR</li>
                                      <li>Under 65 with income within limits</li>
                                    </ul>
                                  </div>
                                )}
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>

                          <div className="bg-blue-50 p-3 rounded-md my-4">
                            <h4 className="text-blue-800 mt-0">Tools to Check Eligibility:</h4>
                            <ul className="mt-2">
                              <li>
                                <a
                                  href={`https://www.healthcare.gov/medicaid-chip/getting-medicaid-chip/`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>Healthcare.gov Eligibility Tool</span>
                                </a>
                              </li>
                              <li>
                                <a
                                  href={`https://www.benefits.gov/benefit-finder`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>Benefits.gov Benefit Finder</span>
                                </a>
                              </li>
                            </ul>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step2-complete"
                              checked={completedSteps.includes(2)}
                              onCheckedChange={() => toggleStepCompletion(2)}
                            />
                            <Label htmlFor="step2-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 3: Gather Required Documents */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 3 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 3 ? null : 3)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(3) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 3 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 3: Gather Required Documents</h3>
                        <p className="text-sm text-muted-foreground">
                          Collect all necessary paperwork for the application
                        </p>
                      </div>
                      <div>
                        {expandedStep === 3 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 3 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>Document Checklist:</h4>
                          <p>Gather the following documents for {getRelationshipText()}:</p>

                          <div className="space-y-2 my-4">
                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-id" />
                              <div>
                                <Label htmlFor="doc-id" className="font-medium">
                                  Proof of Identity
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Birth certificate, driver's license, passport, or state ID
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-citizenship" />
                              <div>
                                <Label htmlFor="doc-citizenship" className="font-medium">
                                  Proof of Citizenship/Immigration Status
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  U.S. birth certificate, passport, naturalization certificate, or immigration documents
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-residence" />
                              <div>
                                <Label htmlFor="doc-residence" className="font-medium">
                                  Proof of Residence
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Utility bill, lease agreement, mortgage statement, or voter registration card
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-ssn" />
                              <div>
                                <Label htmlFor="doc-ssn" className="font-medium">
                                  Social Security Number
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Social Security card or official document showing SSN
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-income" />
                              <div>
                                <Label htmlFor="doc-income" className="font-medium">
                                  Proof of Income
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Pay stubs, Social Security benefit statements, pension statements, tax returns (last 3
                                  months)
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-assets" />
                              <div>
                                <Label htmlFor="doc-assets" className="font-medium">
                                  Proof of Assets
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Bank statements, investment accounts, retirement accounts, property deeds, vehicle
                                  titles (last 5 years)
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-insurance" />
                              <div>
                                <Label htmlFor="doc-insurance" className="font-medium">
                                  Health Insurance Information
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Medicare card, other insurance cards, premium statements
                                </p>
                              </div>
                            </div>

                            {situation === "nursing" && (
                              <>
                                <div className="flex items-start space-x-2">
                                  <Checkbox id="doc-medical" />
                                  <div>
                                    <Label htmlFor="doc-medical" className="font-medium">
                                      Medical Documentation
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Doctor's notes, diagnosis information, list of medications, recent medical
                                      assessments
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-start space-x-2">
                                  <Checkbox id="doc-transfers" />
                                  <div>
                                    <Label htmlFor="doc-transfers" className="font-medium">
                                      Financial Transfers
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Records of any gifts or asset transfers made in the past 5 years
                                    </p>
                                  </div>
                                </div>
                              </>
                            )}

                            <div className="flex items-start space-x-2">
                              <Checkbox id="doc-legal" />
                              <div>
                                <Label htmlFor="doc-legal" className="font-medium">
                                  Legal Documents
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Power of attorney, guardianship papers, advance directives (if applicable)
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-yellow-50 p-3 rounded-md my-4">
                            <p className="text-yellow-800 font-medium">Important Tips:</p>
                            <ul className="mt-2">
                              <li>Make copies of all documents before submitting</li>
                              <li>Organize documents by category</li>
                              <li>
                                For bank statements and financial records, ensure you have the full 5 years if applying
                                for nursing home Medicaid
                              </li>
                              <li>Request missing documents early, as some may take weeks to receive</li>
                            </ul>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step3-complete"
                              checked={completedSteps.includes(3)}
                              onCheckedChange={() => toggleStepCompletion(3)}
                            />
                            <Label htmlFor="step3-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional steps would be added here */}
                  {/* For brevity, I'm showing just the first 3 steps in detail */}

                  {/* Step 4: Complete the Application */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 4 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 4 ? null : 4)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(4) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 4 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 4: Complete the Application</h3>
                        <p className="text-sm text-muted-foreground">Fill out and submit the Medicaid application</p>
                      </div>
                      <div>
                        {expandedStep === 4 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 4 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>Application Options in {getStateName(state)}:</h4>

                          <div className="space-y-4 my-4">
                            <div className="border rounded-md p-3">
                              <h5 className="font-medium">Online Application</h5>
                              <p className="text-sm">
                                Apply through the {getStateName(state)} Medicaid portal or Healthcare.gov
                              </p>
                              <Button variant="outline" size="sm" className="mt-2 gap-1" asChild>
                                <a
                                  href={`https://www.medicaid.gov/state-overviews/stateprofile.html?state=${state.toLowerCase()}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  <span>Go to {getStateName(state)} Medicaid Website</span>
                                </a>
                              </Button>
                            </div>

                            <div className="border rounded-md p-3">
                              <h5 className="font-medium">Paper Application</h5>
                              <p className="text-sm">
                                Download and print the application form, then mail or deliver it to your local Medicaid
                                office
                              </p>
                              <Button variant="outline" size="sm" className="mt-2 gap-1">
                                <Download className="h-3 w-3" />
                                <span>Download Application Form</span>
                              </Button>
                            </div>

                            <div className="border rounded-md p-3">
                              <h5 className="font-medium">In-Person Application</h5>
                              <p className="text-sm">
                                Visit your local Department of Social Services or Medicaid office for assistance
                              </p>
                              <Button variant="outline" size="sm" className="mt-2 gap-1">
                                <span>Find Local Office</span>
                              </Button>
                            </div>

                            <div className="border rounded-md p-3">
                              <h5 className="font-medium">Phone Application</h5>
                              <p className="text-sm">
                                Call the {getStateName(state)} Medicaid helpline to apply by phone
                              </p>
                              <p className="text-sm font-medium mt-1">
                                Phone: {state === "NY" ? "1-800-541-2831" : "1-800-XXX-XXXX"}
                              </p>
                            </div>
                          </div>

                          <h4>Application Tips:</h4>
                          <ul>
                            <li>Answer all questions completely and accurately</li>
                            <li>Include copies (not originals) of all required documents</li>
                            <li>Keep a copy of the completed application for your records</li>
                            <li>Note the date you submitted the application</li>
                            <li>Get a receipt or confirmation number if possible</li>
                            {situation === "nursing" && (
                              <li>Consider working with an elder law attorney for nursing home applications</li>
                            )}
                          </ul>

                          <div className="bg-yellow-50 p-3 rounded-md my-4">
                            <p className="text-yellow-800 font-medium">Important:</p>
                            <p className="text-sm">
                              Be completely honest on the application. Providing false information can result in denial,
                              penalties, or even legal consequences.
                            </p>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step4-complete"
                              checked={completedSteps.includes(4)}
                              onCheckedChange={() => toggleStepCompletion(4)}
                            />
                            <Label htmlFor="step4-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 5: Follow Up on Your Application */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 5 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 5 ? null : 5)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(5) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 5 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 5: Follow Up on Your Application</h3>
                        <p className="text-sm text-muted-foreground">
                          Track your application and respond to requests for information
                        </p>
                      </div>
                      <div>
                        {expandedStep === 5 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 5 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>After Submitting Your Application:</h4>

                          <div className="space-y-4 my-4">
                            <div>
                              <h5 className="font-medium">Expected Timeline</h5>
                              <p className="text-sm">In {getStateName(state)}, Medicaid applications typically take:</p>
                              <ul className="text-sm">
                                <li>45-90 days for regular Medicaid</li>
                                <li>Up to 90 days for nursing home Medicaid</li>
                              </ul>
                            </div>

                            <div>
                              <h5 className="font-medium">Follow-Up Actions</h5>
                              <div className="space-y-2">
                                <div className="flex items-start space-x-2">
                                  <Checkbox id="follow-confirm" />
                                  <div>
                                    <Label htmlFor="follow-confirm" className="font-medium">
                                      Confirm Receipt
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Call the Medicaid office 7-10 days after submission to confirm they received your
                                      application
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-start space-x-2">
                                  <Checkbox id="follow-track" />
                                  <div>
                                    <Label htmlFor="follow-track" className="font-medium">
                                      Track Your Application
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Note your application/confirmation number and check status regularly online or by
                                      phone
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-start space-x-2">
                                  <Checkbox id="follow-respond" />
                                  <div>
                                    <Label htmlFor="follow-respond" className="font-medium">
                                      Respond Promptly to Requests
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Medicaid may request additional information or documentation - respond within the
                                      timeframe given
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-start space-x-2">
                                  <Checkbox id="follow-interview" />
                                  <div>
                                    <Label htmlFor="follow-interview" className="font-medium">
                                      Prepare for Interview
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                      Some applications require an interview - prepare by reviewing your application and
                                      having documents ready
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-blue-50 p-3 rounded-md my-4">
                            <h4 className="text-blue-800 mt-0">Contact Information:</h4>
                            <p className="text-sm">
                              {getStateName(state)} Medicaid Office:{" "}
                              {state === "NY" ? "1-800-541-2831" : "1-800-XXX-XXXX"}
                            </p>
                            <p className="text-sm">
                              Application Status Check:{" "}
                              {state === "NY" ? "https://www.mybenefits.ny.gov" : "[State Website]"}
                            </p>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step5-complete"
                              checked={completedSteps.includes(5)}
                              onCheckedChange={() => toggleStepCompletion(5)}
                            />
                            <Label htmlFor="step5-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 6: Understand the Decision */}
                  <div
                    className={`border rounded-lg ${
                      expandedStep === 6 ? "border-teal-500 shadow-sm" : "border-gray-200"
                    }`}
                  >
                    <div
                      className="flex items-start p-4 cursor-pointer"
                      onClick={() => setExpandedStep(expandedStep === 6 ? null : 6)}
                    >
                      <div className="mr-3 mt-0.5">
                        {completedSteps.includes(6) ? (
                          <CheckCircle2 className="h-5 w-5 text-teal-500" />
                        ) : currentStep === 6 ? (
                          <Circle className="h-5 w-5 text-teal-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-medium">Step 6: Understand the Decision</h3>
                        <p className="text-sm text-muted-foreground">
                          Review your approval or denial and understand next steps
                        </p>
                      </div>
                      <div>
                        {expandedStep === 6 ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </div>

                    {expandedStep === 6 && (
                      <div className="px-4 pb-4 pt-0 ml-8 border-t">
                        <div className="prose prose-sm max-w-none">
                          <h4>If Your Application is Approved:</h4>

                          <div className="space-y-2 my-4">
                            <div className="flex items-start space-x-2">
                              <Checkbox id="approved-review" />
                              <div>
                                <Label htmlFor="approved-review" className="font-medium">
                                  Review Your Benefits
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Carefully review what services are covered and any cost-sharing requirements
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="approved-card" />
                              <div>
                                <Label htmlFor="approved-card" className="font-medium">
                                  Get Your Medicaid Card
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  You should receive a Medicaid card within 7-14 days of approval
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="approved-providers" />
                              <div>
                                <Label htmlFor="approved-providers" className="font-medium">
                                  Find Medicaid Providers
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Locate doctors, facilities, and services that accept Medicaid
                                </p>
                              </div>
                            </div>

                            {situation === "nursing" && (
                              <div className="flex items-start space-x-2">
                                <Checkbox id="approved-facility" />
                                <div>
                                  <Label htmlFor="approved-facility" className="font-medium">
                                    Coordinate with Nursing Facility
                                  </Label>
                                  <p className="text-sm text-muted-foreground">
                                    Provide Medicaid approval information to the nursing home and understand what will
                                    be covered
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          <h4>If Your Application is Denied:</h4>

                          <div className="space-y-2 my-4">
                            <div className="flex items-start space-x-2">
                              <Checkbox id="denied-understand" />
                              <div>
                                <Label htmlFor="denied-understand" className="font-medium">
                                  Understand the Reason
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  The denial letter should explain why you were denied - review it carefully
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="denied-appeal" />
                              <div>
                                <Label htmlFor="denied-appeal" className="font-medium">
                                  File an Appeal
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  You typically have 60 days to appeal a Medicaid denial - instructions should be in
                                  your denial letter
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="denied-consult" />
                              <div>
                                <Label htmlFor="denied-consult" className="font-medium">
                                  Consider Professional Help
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  An elder law attorney or Medicaid planner may help with appeals or reapplications
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-2">
                              <Checkbox id="denied-alternatives" />
                              <div>
                                <Label htmlFor="denied-alternatives" className="font-medium">
                                  Explore Alternatives
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                  Look into other programs or benefits that might help with healthcare costs
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-yellow-50 p-3 rounded-md my-4">
                            <p className="text-yellow-800 font-medium">Important:</p>
                            <p className="text-sm">
                              Medicaid coverage must be renewed periodically (usually annually). Mark your calendar for
                              renewal dates to avoid coverage gaps.
                            </p>
                          </div>

                          <div className="flex items-center mt-4 space-x-2">
                            <Checkbox
                              id="step6-complete"
                              checked={completedSteps.includes(6)}
                              onCheckedChange={() => toggleStepCompletion(6)}
                            />
                            <Label htmlFor="step6-complete">Mark as completed</Label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Additional steps for nursing home Medicaid */}
                  {situation === "nursing" && (
                    <>
                      {/* Step 7: Plan for Patient Responsibility */}
                      <div
                        className={`border rounded-lg ${
                          expandedStep === 7 ? "border-teal-500 shadow-sm" : "border-gray-200"
                        }`}
                      >
                        <div
                          className="flex items-start p-4 cursor-pointer"
                          onClick={() => setExpandedStep(expandedStep === 7 ? null : 7)}
                        >
                          <div className="mr-3 mt-0.5">
                            {completedSteps.includes(7) ? (
                              <CheckCircle2 className="h-5 w-5 text-teal-500" />
                            ) : currentStep === 7 ? (
                              <Circle className="h-5 w-5 text-teal-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-300" />
                            )}
                          </div>
                          <div className="flex-grow">
                            <h3 className="font-medium">Step 7: Plan for Patient Responsibility</h3>
                            <p className="text-sm text-muted-foreground">
                              Understand and prepare for ongoing financial obligations
                            </p>
                          </div>
                          <div>
                            {expandedStep === 7 ? (
                              <ChevronUp className="h-5 w-5 text-gray-500" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-500" />
                            )}
                          </div>
                        </div>

                        {expandedStep === 7 && (
                          <div className="px-4 pb-4 pt-0 ml-8 border-t">
                            <div className="prose prose-sm max-w-none">
                              <h4>Understanding Patient Responsibility:</h4>
                              <p>
                                Even with Medicaid coverage for nursing home care, the recipient typically must
                                contribute most of their monthly income toward the cost of care.
                              </p>

                              <div className="space-y-4 my-4">
                                <div>
                                  <h5 className="font-medium">Income Allocation</h5>
                                  <ul className="text-sm">
                                    <li>
                                      Most of the Medicaid recipient's monthly income goes to the nursing facility
                                    </li>
                                    <li>A small personal needs allowance (typically $50-$70/month) is retained</li>
                                    <li>If applicable, an allowance for the community spouse may be permitted</li>
                                    <li>Certain medical expenses not covered by Medicaid may be deducted</li>
                                  </ul>
                                </div>

                                <div>
                                  <h5 className="font-medium">Managing Patient Responsibility</h5>
                                  <div className="space-y-2">
                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="pr-calculate" />
                                      <div>
                                        <Label htmlFor="pr-calculate" className="font-medium">
                                          Calculate the Amount
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Review your Medicaid approval notice to understand the exact patient
                                          responsibility amount
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="pr-setup" />
                                      <div>
                                        <Label htmlFor="pr-setup" className="font-medium">
                                          Set Up Payment Method
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Arrange for monthly payments to the nursing facility (direct deposit,
                                          automatic payment, etc.)
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="pr-track" />
                                      <div>
                                        <Label htmlFor="pr-track" className="font-medium">
                                          Track Payments
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Keep records of all payments made to the facility
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-yellow-50 p-3 rounded-md my-4">
                                <p className="text-yellow-800 font-medium">Important:</p>
                                <p className="text-sm">
                                  Failure to pay the patient responsibility portion can jeopardize Medicaid coverage. If
                                  income changes, report it to Medicaid immediately as it may affect the patient
                                  responsibility amount.
                                </p>
                              </div>

                              <div className="flex items-center mt-4 space-x-2">
                                <Checkbox
                                  id="step7-complete"
                                  checked={completedSteps.includes(7)}
                                  onCheckedChange={() => toggleStepCompletion(7)}
                                />
                                <Label htmlFor="step7-complete">Mark as completed</Label>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Step 8: Understand Estate Recovery */}
                      <div
                        className={`border rounded-lg ${
                          expandedStep === 8 ? "border-teal-500 shadow-sm" : "border-gray-200"
                        }`}
                      >
                        <div
                          className="flex items-start p-4 cursor-pointer"
                          onClick={() => setExpandedStep(expandedStep === 8 ? null : 8)}
                        >
                          <div className="mr-3 mt-0.5">
                            {completedSteps.includes(8) ? (
                              <CheckCircle2 className="h-5 w-5 text-teal-500" />
                            ) : currentStep === 8 ? (
                              <Circle className="h-5 w-5 text-teal-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-300" />
                            )}
                          </div>
                          <div className="flex-grow">
                            <h3 className="font-medium">Step 8: Understand Estate Recovery</h3>
                            <p className="text-sm text-muted-foreground">
                              Learn how Medicaid may recover costs after the recipient's death
                            </p>
                          </div>
                          <div>
                            {expandedStep === 8 ? (
                              <ChevronUp className="h-5 w-5 text-gray-500" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-500" />
                            )}
                          </div>
                        </div>

                        {expandedStep === 8 && (
                          <div className="px-4 pb-4 pt-0 ml-8 border-t">
                            <div className="prose prose-sm max-w-none">
                              <h4>Medicaid Estate Recovery Program:</h4>
                              <p>
                                Federal law requires states to recover the cost of Medicaid benefits from the estates of
                                certain deceased recipients.
                              </p>

                              <div className="space-y-4 my-4">
                                <div>
                                  <h5 className="font-medium">What You Should Know</h5>
                                  <ul className="text-sm">
                                    <li>
                                      Recovery applies to Medicaid recipients who were 55+ or permanently
                                      institutionalized
                                    </li>
                                    <li>
                                      Recovery is for nursing facility services, home and community-based services, and
                                      related hospital and prescription drug services
                                    </li>
                                    <li>Recovery typically occurs after the death of the Medicaid recipient</li>
                                    <li>Recovery is limited to assets that pass through the recipient's estate</li>
                                  </ul>
                                </div>

                                <div>
                                  <h5 className="font-medium">Exemptions and Deferrals</h5>
                                  <p className="text-sm">Recovery may be deferred or waived if:</p>
                                  <ul className="text-sm">
                                    <li>There is a surviving spouse</li>
                                    <li>There is a child under 21</li>
                                    <li>There is a blind or disabled child of any age</li>
                                    <li>Recovery would cause undue hardship to survivors</li>
                                  </ul>
                                </div>

                                <div>
                                  <h5 className="font-medium">Planning Considerations</h5>
                                  <div className="space-y-2">
                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="er-understand" />
                                      <div>
                                        <Label htmlFor="er-understand" className="font-medium">
                                          Understand State Rules
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Estate recovery varies by state - learn the specific rules in{" "}
                                          {getStateName(state)}
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="er-consult" />
                                      <div>
                                        <Label htmlFor="er-consult" className="font-medium">
                                          Consult an Elder Law Attorney
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Get professional advice on estate planning in the context of Medicaid
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-start space-x-2">
                                      <Checkbox id="er-plan" />
                                      <div>
                                        <Label htmlFor="er-plan" className="font-medium">
                                          Review Estate Plans
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                          Update wills, trusts, and other estate planning documents as needed
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-blue-50 p-3 rounded-md my-4">
                                <h4 className="text-blue-800 mt-0">Resources:</h4>
                                <ul className="mt-2">
                                  <li>
                                    <a
                                      href="https://www.medicaid.gov/medicaid/eligibility/estate-recovery/index.html"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-blue-600 hover:underline"
                                    >
                                      <ExternalLink className="h-3 w-3" />
                                      <span>Medicaid Estate Recovery Overview</span>
                                    </a>
                                  </li>
                                  <li>
                                    <a
                                      href={`https://www.medicaid.gov/state-overviews/stateprofile.html?state=${state.toLowerCase()}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1 text-blue-600 hover:underline"
                                    >
                                      <ExternalLink className="h-3 w-3" />
                                      <span>{getStateName(state)} Medicaid Estate Recovery Information</span>
                                    </a>
                                  </li>
                                </ul>
                              </div>

                              <div className="flex items-center mt-4 space-x-2">
                                <Checkbox
                                  id="step8-complete"
                                  checked={completedSteps.includes(8)}
                                  onCheckedChange={() => toggleStepCompletion(8)}
                                />
                                <Label htmlFor="step8-complete">Mark as completed</Label>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  <div className="mt-6">
                    <Button onClick={() => setShowAllSteps(!showAllSteps)} variant="outline" className="w-full">
                      {showAllSteps ? "Show Current Step Only" : "Show All Steps"}
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={goToPreviousStep} disabled={currentStep === 1}>
                  Previous Step
                </Button>
                <Button onClick={goToNextStep} disabled={currentStep === totalSteps}>
                  Next Step
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium mb-2">{getStateName(state)} Medicaid Resources</h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href={`https://www.medicaid.gov/state-overviews/stateprofile.html?state=${state.toLowerCase()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Official {getStateName(state)} Medicaid Website</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.medicaid.gov/medicaid/eligibility/index.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Medicaid Eligibility Guidelines</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.benefits.gov/benefit-finder"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Benefits.gov Benefit Finder</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-medium mb-2">Professional Help</h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href="https://www.naela.org/findlawyer"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Find an Elder Law Attorney</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.shiphelp.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>State Health Insurance Assistance Program</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.eldercare.acl.gov/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-teal-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>Eldercare Locator</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Document Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-id" />
                    <Label htmlFor="doc-list-id">Identification</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-citizenship" />
                    <Label htmlFor="doc-list-citizenship">Citizenship/Immigration</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-residence" />
                    <Label htmlFor="doc-list-residence">Proof of Residence</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-income" />
                    <Label htmlFor="doc-list-income">Income Documentation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-assets" />
                    <Label htmlFor="doc-list-assets">Asset Documentation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-medical" />
                    <Label htmlFor="doc-list-medical">Medical Records</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-insurance" />
                    <Label htmlFor="doc-list-insurance">Insurance Information</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="doc-list-legal" />
                    <Label htmlFor="doc-list-legal">Legal Documents</Label>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="mt-4 w-full gap-1">
                  <Download className="h-3 w-3" />
                  <span>Download Full Checklist</span>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Have questions about this workflow or need personalized assistance?
                </p>
                <Button className="w-full">Contact an Advisor</Button>
                <p className="text-xs text-center text-muted-foreground">
                  Free consultation with an elder care specialist
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t bg-slate-50">
        <div className="container px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} ElderWise. All rights reserved.</p>
            <p className="mt-2">
              Information last updated: May 2024. This workflow is for informational purposes only and does not
              constitute legal advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
