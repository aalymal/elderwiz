"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function WorkflowStartPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get("query") || ""
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({
    relationship: "",
    state: "",
    stage: "",
    situation: "",
  })

  // Determine if the query is about Medicaid
  const isMedicaidQuery = query.toLowerCase().includes("medicaid")

  // Set a default title based on the query
  const [title, setTitle] = useState(
    isMedicaidQuery ? "Apply for Medicaid" : query ? `Help with: ${query}` : "Create Your Workflow",
  )

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      // Navigate to the personalized workflow page
      router.push(`/workflow/medicaid?${new URLSearchParams(answers).toString()}`)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    } else {
      router.push("/")
    }
  }

  const updateAnswer = (key, value) => {
    setAnswers({ ...answers, [key]: value })
  }

  const isNextDisabled = () => {
    switch (step) {
      case 1:
        return !answers.relationship
      case 2:
        return !answers.state
      case 3:
        return !answers.stage
      case 4:
        return !answers.situation
      default:
        return false
    }
  }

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
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">Cancel</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 container px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span>Step {step} of 4</span>
              <span>{step * 25}% Complete</span>
            </div>
            <Progress value={step * 25} className="h-2" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>Let's create a personalized workflow to help you navigate this process</CardDescription>
            </CardHeader>
            <CardContent>
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="relationship">Who needs Medicaid?</Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <HelpCircle className="h-4 w-4" />
                              <span className="sr-only">Why we ask this</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              This helps us tailor the workflow to your specific relationship with the applicant.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <RadioGroup
                      value={answers.relationship}
                      onValueChange={(value) => updateAnswer("relationship", value)}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="parent" id="parent" />
                        <Label htmlFor="parent">My parent or older relative</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="spouse" id="spouse" />
                        <Label htmlFor="spouse">My spouse or partner</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="self" id="self" />
                        <Label htmlFor="self">Myself</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other">Someone else</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="state">What state does this person live in?</Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <HelpCircle className="h-4 w-4" />
                              <span className="sr-only">Why we ask this</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              Medicaid eligibility and application processes vary by state, so this is essential for
                              accurate guidance.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Select value={answers.state} onValueChange={(value) => updateAnswer("state", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AL">Alabama</SelectItem>
                        <SelectItem value="AK">Alaska</SelectItem>
                        <SelectItem value="AZ">Arizona</SelectItem>
                        <SelectItem value="AR">Arkansas</SelectItem>
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="CO">Colorado</SelectItem>
                        <SelectItem value="CT">Connecticut</SelectItem>
                        <SelectItem value="DE">Delaware</SelectItem>
                        <SelectItem value="FL">Florida</SelectItem>
                        <SelectItem value="GA">Georgia</SelectItem>
                        <SelectItem value="HI">Hawaii</SelectItem>
                        <SelectItem value="ID">Idaho</SelectItem>
                        <SelectItem value="IL">Illinois</SelectItem>
                        <SelectItem value="IN">Indiana</SelectItem>
                        <SelectItem value="IA">Iowa</SelectItem>
                        <SelectItem value="KS">Kansas</SelectItem>
                        <SelectItem value="KY">Kentucky</SelectItem>
                        <SelectItem value="LA">Louisiana</SelectItem>
                        <SelectItem value="ME">Maine</SelectItem>
                        <SelectItem value="MD">Maryland</SelectItem>
                        <SelectItem value="MA">Massachusetts</SelectItem>
                        <SelectItem value="MI">Michigan</SelectItem>
                        <SelectItem value="MN">Minnesota</SelectItem>
                        <SelectItem value="MS">Mississippi</SelectItem>
                        <SelectItem value="MO">Missouri</SelectItem>
                        <SelectItem value="MT">Montana</SelectItem>
                        <SelectItem value="NE">Nebraska</SelectItem>
                        <SelectItem value="NV">Nevada</SelectItem>
                        <SelectItem value="NH">New Hampshire</SelectItem>
                        <SelectItem value="NJ">New Jersey</SelectItem>
                        <SelectItem value="NM">New Mexico</SelectItem>
                        <SelectItem value="NY">New York</SelectItem>
                        <SelectItem value="NC">North Carolina</SelectItem>
                        <SelectItem value="ND">North Dakota</SelectItem>
                        <SelectItem value="OH">Ohio</SelectItem>
                        <SelectItem value="OK">Oklahoma</SelectItem>
                        <SelectItem value="OR">Oregon</SelectItem>
                        <SelectItem value="PA">Pennsylvania</SelectItem>
                        <SelectItem value="RI">Rhode Island</SelectItem>
                        <SelectItem value="SC">South Carolina</SelectItem>
                        <SelectItem value="SD">South Dakota</SelectItem>
                        <SelectItem value="TN">Tennessee</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
                        <SelectItem value="UT">Utah</SelectItem>
                        <SelectItem value="VT">Vermont</SelectItem>
                        <SelectItem value="VA">Virginia</SelectItem>
                        <SelectItem value="WA">Washington</SelectItem>
                        <SelectItem value="WV">West Virginia</SelectItem>
                        <SelectItem value="WI">Wisconsin</SelectItem>
                        <SelectItem value="WY">Wyoming</SelectItem>
                        <SelectItem value="DC">District of Columbia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="stage">Where are you in the Medicaid application process?</Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <HelpCircle className="h-4 w-4" />
                              <span className="sr-only">Why we ask this</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              This helps us determine which steps you've already completed and where to start your
                              workflow.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <RadioGroup value={answers.stage} onValueChange={(value) => updateAnswer("stage", value)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="researching" id="researching" />
                        <Label htmlFor="researching">Just researching, haven't started yet</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="eligibility" id="eligibility" />
                        <Label htmlFor="eligibility">Trying to determine eligibility</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="gathering" id="gathering" />
                        <Label htmlFor="gathering">Gathering documents for application</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="submitted" id="submitted" />
                        <Label htmlFor="submitted">Application submitted, waiting for decision</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="denied" id="denied" />
                        <Label htmlFor="denied">Application was denied, need to appeal or reapply</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="situation">What type of Medicaid coverage are you seeking?</Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <HelpCircle className="h-4 w-4" />
                              <span className="sr-only">Why we ask this</span>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              Different Medicaid programs have different eligibility requirements and application
                              processes.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <RadioGroup value={answers.situation} onValueChange={(value) => updateAnswer("situation", value)}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="general" id="general" />
                        <Label htmlFor="general">General healthcare coverage</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="nursing" id="nursing" />
                        <Label htmlFor="nursing">Nursing home / Long-term care</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="home" id="home" />
                        <Label htmlFor="home">Home and community-based services</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="disability" id="disability" />
                        <Label htmlFor="disability">Coverage due to disability</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unsure" id="unsure" />
                        <Label htmlFor="unsure">Not sure, need guidance</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                {step === 1 ? "Cancel" : "Back"}
              </Button>
              <Button onClick={handleNext} disabled={isNextDisabled()}>
                {step < 4 ? "Continue" : "Create Workflow"}
                {step < 4 && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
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
