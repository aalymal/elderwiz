import Link from "next/link"
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Progress } from "@/components/ui/progress"

export default function EligibilityCheckerPage() {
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

      <main className="flex-1 container px-4 py-8">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/tools" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tools</span>
          </Link>
        </Button>

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Benefit Eligibility Checker</h1>
            <p className="text-muted-foreground">
              Answer a few questions to see which benefits and programs your loved one may qualify for
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span>Step 1 of 5: Basic Information</span>
              <span>20% Complete</span>
            </div>
            <Progress value={20} className="h-2" />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Tell us about the person who needs care</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="Enter age" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" placeholder="Enter ZIP code" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Gender</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <HelpCircle className="h-4 w-4" />
                          <span className="sr-only">Why we ask this</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">Some benefits have different eligibility criteria based on gender.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <RadioGroup defaultValue="female">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Other/Prefer not to say</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Marital Status</Label>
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
                          Marital status can affect eligibility for certain benefits, especially those with household
                          income requirements.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select marital status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single, never married</SelectItem>
                    <SelectItem value="married">Married</SelectItem>
                    <SelectItem value="divorced">Divorced</SelectItem>
                    <SelectItem value="separated">Separated</SelectItem>
                    <SelectItem value="widowed">Widowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Special Status (check all that apply)</Label>
                <div className="grid gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="veteran" />
                    <Label htmlFor="veteran">Veteran</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="disability" />
                    <Label htmlFor="disability">Has a disability</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="working" />
                    <Label htmlFor="working">Currently working</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="medicare" />
                    <Label htmlFor="medicare">Already on Medicare</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="medicaid" />
                    <Label htmlFor="medicaid">Already on Medicaid</Label>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button asChild>
                <Link href="/tools/eligibility-checker/step2">
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Your information is secure and will not be stored unless you create an account.
            </p>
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
