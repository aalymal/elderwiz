"use client"

import { useState } from "react"
import { Search, MapPin, Filter, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface SearchPanelProps {
  title: string
  placeholder: string
  locationBased?: boolean
}

export default function SearchPanel({ title, placeholder, locationBased = false }: SearchPanelProps) {
  const [location, setLocation] = useState("")

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">{title}</h3>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder={placeholder} className="pl-9" />
        </div>

        {locationBased && (
          <div className="relative md:w-1/3">
            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Enter ZIP code or city"
              className="pl-9"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        )}

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle>Filter Results</SheetTitle>
              <SheetDescription>Narrow down options based on specific criteria</SheetDescription>
            </SheetHeader>
            <div className="py-4 space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Eligibility</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="age-65" />
                    <Label htmlFor="age-65">Age 65+</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="low-income" />
                    <Label htmlFor="low-income">Low Income</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="disability" />
                    <Label htmlFor="disability">Disability</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="veteran" />
                    <Label htmlFor="veteran">Veteran</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Program Type</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="federal" />
                    <Label htmlFor="federal">Federal</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="state" />
                    <Label htmlFor="state">State</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="local" />
                    <Label htmlFor="local">Local</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="nonprofit" />
                    <Label htmlFor="nonprofit">Non-profit</Label>
                  </div>
                </div>
              </div>

              {locationBased && (
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <h4 className="font-medium">Distance</h4>
                    <span className="text-sm text-muted-foreground">25 miles</span>
                  </div>
                  <Slider defaultValue={[25]} max={100} step={5} />
                </div>
              )}

              <div className="pt-4 flex justify-between">
                <Button variant="outline">Reset</Button>
                <Button>Apply Filters</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <Button className="gap-2">
          <span>Search</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">
          Medicare
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">
          Medicaid
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">
          Social Security
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">
          Veterans Benefits
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-slate-100">
          Tax Relief
        </Badge>
      </div>
    </div>
  )
}
