"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { TrendingUp, DollarSign, Home, Building2, Calendar, Wallet, PiggyBank, ArrowUpRight } from "lucide-react"

const returnPresets = [
  { label: "35%", value: 35 },
  { label: "40%", value: 40 },
  { label: "45%", value: 45 },
]

export function InvestmentCalculator() {
  const [purchasePrice, setPurchasePrice] = useState(150000)
  const [returnRate, setReturnRate] = useState(40)
  const appreciationRate = 8 // Fixed 8% annual property appreciation

  const calculations = useMemo(() => {
    // Annual cash flow return
    const yearlyCashFlow = purchasePrice * (returnRate / 100)
    const monthlyCashFlow = yearlyCashFlow / 12

    // 30-year projections
    const years30Data = []
    let propertyValue = purchasePrice
    let totalCashFlow = 0
    
    for (let year = 1; year <= 30; year++) {
      propertyValue = propertyValue * (1 + appreciationRate / 100)
      totalCashFlow += yearlyCashFlow
      years30Data.push({
        year,
        propertyValue,
        totalCashFlow,
        totalWealth: propertyValue + totalCashFlow
      })
    }

    const year5 = years30Data[4]
    const year10 = years30Data[9]
    const year20 = years30Data[19]
    const year30 = years30Data[29]

    // Total equity gain (appreciation only)
    const totalAppreciation30 = year30.propertyValue - purchasePrice
    const totalCashFlow30 = year30.totalCashFlow
    const totalWealth30 = year30.totalWealth

    return {
      yearlyCashFlow,
      monthlyCashFlow,
      year5,
      year10,
      year20,
      year30,
      totalAppreciation30,
      totalCashFlow30,
      totalWealth30,
    }
  }, [purchasePrice, returnRate])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <Card className="border-emerald/30 bg-card shadow-xl">
      <CardHeader className="border-b border-border pb-6 bg-gradient-to-r from-primary/5 to-emerald/5">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-emerald/10">
            <TrendingUp className="size-6 text-emerald" />
          </div>
          <div>
            <CardTitle className="font-serif text-2xl">Investment Return Calculator</CardTitle>
            <CardDescription>
              Calculate your potential returns and 30-year wealth projection
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Input Section */}
          <div className="space-y-8">
            {/* Property Purchase Price */}
            <div className="space-y-4">
              <Label htmlFor="amount" className="text-sm font-semibold flex items-center gap-2">
                <Home className="size-4 text-emerald" />
                Property Purchase Price
              </Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="amount"
                  type="text"
                  value={purchasePrice.toLocaleString()}
                  onChange={(e) => {
                    const value = e.target.value.replace(/,/g, "")
                    const num = parseInt(value) || 0
                    setPurchasePrice(Math.min(Math.max(num, 0), 10000000))
                  }}
                  className="pl-11 text-xl font-bold h-14 border-2 focus:border-emerald"
                />
              </div>
              <Slider
                value={[purchasePrice]}
                onValueChange={([value]) => setPurchasePrice(value)}
                min={50000}
                max={2000000}
                step={10000}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground font-medium">
                <span>$50,000</span>
                <span>$2,000,000</span>
              </div>
            </div>

            {/* Return Rate */}
            <div className="space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Wallet className="size-4 text-gold" />
                Target Annual Cash Flow Return: <span className="text-emerald text-lg">{returnRate}%</span>
              </Label>
              <div className="flex gap-2">
                {returnPresets.map((preset) => (
                  <Button
                    key={preset.value}
                    variant={returnRate === preset.value ? "default" : "outline"}
                    size="lg"
                    onClick={() => setReturnRate(preset.value)}
                    className={`flex-1 font-bold text-lg ${
                      returnRate === preset.value 
                        ? "bg-emerald hover:bg-emerald/90 text-emerald-foreground shadow-lg shadow-emerald/25" 
                        : "hover:border-emerald hover:text-emerald"
                    }`}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              <Slider
                value={[returnRate]}
                onValueChange={([value]) => setReturnRate(value)}
                min={20}
                max={50}
                step={1}
                className="py-2"
              />
            </div>

            {/* Property Appreciation Info */}
            <div className="rounded-xl border-2 border-gold/30 bg-gold/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-gold/20">
                  <ArrowUpRight className="size-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Property Appreciation Rate</p>
                  <p className="text-2xl font-bold text-gold">{appreciationRate}% annually</p>
                  <p className="text-xs text-muted-foreground mt-1">Historical average real estate appreciation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-5">
            {/* Monthly & Yearly Cash Flow */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-emerald/30 bg-emerald/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-emerald/20">
                    <Calendar className="size-5 text-emerald" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Monthly Cash Flow</p>
                    <p className="text-2xl font-bold text-emerald">
                      {formatCurrency(calculations.monthlyCashFlow)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-emerald/30 bg-emerald/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-emerald/20">
                    <TrendingUp className="size-5 text-emerald" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Yearly Cash Flow</p>
                    <p className="text-2xl font-bold text-emerald">
                      {formatCurrency(calculations.yearlyCashFlow)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 30-Year Projection Table */}
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="bg-primary/5 px-5 py-3 border-b border-border">
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <Building2 className="size-4 text-primary" />
                  30-Year Wealth Projection
                </p>
              </div>
              <div className="divide-y divide-border">
                <div className="grid grid-cols-4 gap-2 px-5 py-3 text-xs font-semibold text-muted-foreground bg-muted/30">
                  <span>Year</span>
                  <span>Property Value</span>
                  <span>Total Cash Flow</span>
                  <span>Total Wealth</span>
                </div>
                {[calculations.year5, calculations.year10, calculations.year20, calculations.year30].map((data) => (
                  <div key={data.year} className="grid grid-cols-4 gap-2 px-5 py-3 text-sm">
                    <span className="font-semibold text-foreground">Year {data.year}</span>
                    <span className="text-gold font-medium">{formatCurrency(data.propertyValue)}</span>
                    <span className="text-emerald font-medium">{formatCurrency(data.totalCashFlow)}</span>
                    <span className="font-bold text-foreground">{formatCurrency(data.totalWealth)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 30-Year Total */}
            <div className="rounded-xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-emerald/5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                  <PiggyBank className="size-7 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total 30-Year Wealth</p>
                  <p className="text-3xl font-bold text-foreground">
                    {formatCurrency(calculations.totalWealth30)}
                  </p>
                  <div className="flex gap-4 mt-2 text-xs">
                    <span className="text-gold">{formatCurrency(calculations.totalAppreciation30)} appreciation</span>
                    <span className="text-emerald">{formatCurrency(calculations.totalCashFlow30)} cash flow</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 rounded-xl border border-border/50 bg-muted/20 p-5">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong>Disclaimer:</strong> Calculator results are illustrative estimates only and do not constitute a guarantee of returns. 
            The 8% annual appreciation rate is based on historical averages and actual appreciation may vary significantly by market and property. 
            Actual investment performance depends on deal structure, market conditions, property management, and other risk factors. 
            You own the property outright. Investment opportunities are subject to review and applicable legal requirements.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
