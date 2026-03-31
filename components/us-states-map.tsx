"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const excludedStates = ["PA", "SC", "NV", "AL"]

const states = [
  { abbr: "AL", name: "Alabama" },
  { abbr: "AK", name: "Alaska" },
  { abbr: "AZ", name: "Arizona" },
  { abbr: "AR", name: "Arkansas" },
  { abbr: "CA", name: "California" },
  { abbr: "CO", name: "Colorado" },
  { abbr: "CT", name: "Connecticut" },
  { abbr: "DE", name: "Delaware" },
  { abbr: "FL", name: "Florida" },
  { abbr: "GA", name: "Georgia" },
  { abbr: "HI", name: "Hawaii" },
  { abbr: "ID", name: "Idaho" },
  { abbr: "IL", name: "Illinois" },
  { abbr: "IN", name: "Indiana" },
  { abbr: "IA", name: "Iowa" },
  { abbr: "KS", name: "Kansas" },
  { abbr: "KY", name: "Kentucky" },
  { abbr: "LA", name: "Louisiana" },
  { abbr: "ME", name: "Maine" },
  { abbr: "MD", name: "Maryland" },
  { abbr: "MA", name: "Massachusetts" },
  { abbr: "MI", name: "Michigan" },
  { abbr: "MN", name: "Minnesota" },
  { abbr: "MS", name: "Mississippi" },
  { abbr: "MO", name: "Missouri" },
  { abbr: "MT", name: "Montana" },
  { abbr: "NE", name: "Nebraska" },
  { abbr: "NV", name: "Nevada" },
  { abbr: "NH", name: "New Hampshire" },
  { abbr: "NJ", name: "New Jersey" },
  { abbr: "NM", name: "New Mexico" },
  { abbr: "NY", name: "New York" },
  { abbr: "NC", name: "North Carolina" },
  { abbr: "ND", name: "North Dakota" },
  { abbr: "OH", name: "Ohio" },
  { abbr: "OK", name: "Oklahoma" },
  { abbr: "OR", name: "Oregon" },
  { abbr: "PA", name: "Pennsylvania" },
  { abbr: "RI", name: "Rhode Island" },
  { abbr: "SC", name: "South Carolina" },
  { abbr: "SD", name: "South Dakota" },
  { abbr: "TN", name: "Tennessee" },
  { abbr: "TX", name: "Texas" },
  { abbr: "UT", name: "Utah" },
  { abbr: "VT", name: "Vermont" },
  { abbr: "VA", name: "Virginia" },
  { abbr: "WA", name: "Washington" },
  { abbr: "WV", name: "West Virginia" },
  { abbr: "WI", name: "Wisconsin" },
  { abbr: "WY", name: "Wyoming" },
]

export function USStatesMap() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)

  const activeStates = states.filter((s) => !excludedStates.includes(s.abbr))
  const excludedStatesList = states.filter((s) => excludedStates.includes(s.abbr))

  return (
    <div className="w-full">
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-1.5">
        {states.map((state) => {
          const isExcluded = excludedStates.includes(state.abbr)
          const isHovered = hoveredState === state.abbr
          
          return (
            <div
              key={state.abbr}
              onMouseEnter={() => setHoveredState(state.abbr)}
              onMouseLeave={() => setHoveredState(null)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-md text-xs font-medium transition-all duration-200 cursor-default",
                isExcluded
                  ? "bg-muted/50 text-muted-foreground/50 line-through"
                  : "bg-emerald text-emerald-foreground hover:scale-105 hover:shadow-md",
                isHovered && !isExcluded && "ring-2 ring-gold ring-offset-2 ring-offset-background"
              )}
            >
              {state.abbr}
              {isHovered && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 text-[10px] text-background z-10">
                  {state.name}
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-emerald" />
          <span className="text-muted-foreground">Active ({activeStates.length} states)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-muted/50" />
          <span className="text-muted-foreground">Not Currently Active ({excludedStatesList.length} states)</span>
        </div>
      </div>
      
      <p className="mt-4 text-center text-xs text-muted-foreground">
        We do not currently operate in: Pennsylvania, South Carolina, Nevada, and Alabama
      </p>
    </div>
  )
}
