import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { 
  Hotel, 
  UtensilsCrossed, 
  Car, 
  Ticket, 
  Calendar,
  IndianRupee,
  TrendingUp,
  Users,
  Plane,
  ShoppingBag,
  Heart,
  Download,
  Share2,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Star,
  Moon,
  Sun
} from "lucide-react";
import { toast } from "sonner";

interface BudgetCategory {
  icon: any;
  label: string;
  key: string;
  perDay: number;
  min: number;
  max: number;
  color: string;
  description: string;
  tips: string[];
}

interface TravelStyle {
  id: string;
  label: string;
  icon: any;
  description: string;
  multipliers: Record<string, number>;
}

interface SavingsTip {
  id: string;
  category: string;
  title: string;
  description: string;
  savings: number;
}

interface Currency {
  code: string;
  symbol: string;
  name: string;
  rate: number;
}

export const BudgetCalculator = () => {
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [currency, setCurrency] = useState<Currency>({ code: "INR", symbol: "₹", name: "Indian Rupee", rate: 1 });
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [budgets, setBudgets] = useState<Record<string, number>>({
    accommodation: 2000,
    food: 1000,
    transport: 800,
    activities: 1200,
    flights: 5000,
    shopping: 500,
    insurance: 200,
    miscellaneous: 300,
  });

  const [travelStyle, setTravelStyle] = useState<string>("standard");
  const [seasonMultiplier, setSeasonMultiplier] = useState(1);
  const [includeFlights, setIncludeFlights] = useState(true);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);

  const travelStyles: TravelStyle[] = [
    { 
      id: "budget", 
      label: "Budget", 
      icon: IndianRupee, 
      description: "Hostels, street food, public transport",
      multipliers: { accommodation: 0.6, food: 0.7, transport: 0.5, activities: 0.8 }
    },
    { 
      id: "standard", 
      label: "Standard", 
      icon: Hotel, 
      description: "Hotels, restaurants, private transport",
      multipliers: { accommodation: 1, food: 1, transport: 1, activities: 1 }
    },
    { 
      id: "luxury", 
      label: "Luxury", 
      icon: Star, 
      description: "5-star hotels, fine dining, private tours",
      multipliers: { accommodation: 2.5, food: 2, transport: 2, activities: 1.8 }
    },
  ];

  const categories: BudgetCategory[] = [
    { 
      icon: Hotel, 
      label: "Accommodation", 
      key: "accommodation", 
      perDay: 2000, 
      min: 500, 
      max: 20000, 
      color: "text-blue-500",
      description: "Hotels, hostels, vacation rentals",
      tips: ["Book 2-3 months in advance", "Consider alternative accommodations", "Check for weekly/monthly discounts"]
    },
    { 
      icon: UtensilsCrossed, 
      label: "Food & Dining", 
      key: "food", 
      perDay: 1000, 
      min: 300, 
      max: 5000, 
      color: "text-green-500",
      description: "Restaurants, cafes, street food",
      tips: ["Try local street food", "Book hotels with breakfast included", "Cook some meals yourself"]
    },
    { 
      icon: Car, 
      label: "Transportation", 
      key: "transport", 
      perDay: 800, 
      min: 200, 
      max: 5000, 
      color: "text-orange-500",
      description: "Local transport, taxis, rental cars",
      tips: ["Use public transportation", "Consider ride-sharing", "Walk for short distances"]
    },
    { 
      icon: Ticket, 
      label: "Activities", 
      key: "activities", 
      perDay: 1200, 
      min: 200, 
      max: 10000, 
      color: "text-purple-500",
      description: "Tours, museums, attractions",
      tips: ["Look for combo tickets", "Check free walking tours", "Book online in advance"]
    },
    { 
      icon: Plane, 
      label: "Flights", 
      key: "flights", 
      perDay: 0, 
      min: 0, 
      max: 50000, 
      color: "text-sky-500",
      description: "Round-trip airfare",
      tips: ["Book 6-8 weeks in advance", "Be flexible with dates", "Use incognito mode"]
    },
    { 
      icon: ShoppingBag, 
      label: "Shopping", 
      key: "shopping", 
      perDay: 500, 
      min: 0, 
      max: 10000, 
      color: "text-pink-500",
      description: "Souvenirs, gifts, personal items",
      tips: ["Set a shopping budget", "Buy from local markets", "Compare prices"]
    },
  ];

  const savingsTips: SavingsTip[] = [
    { id: "1", category: "accommodation", title: "Book longer stays", description: "Many hotels offer discounts for stays over 3 nights", savings: 15 },
    { id: "2", category: "food", title: "Local markets", description: "Shop at local markets instead of restaurants", savings: 40 },
    { id: "3", category: "transport", title: "Public transport pass", description: "Get weekly/monthly passes for unlimited travel", savings: 30 },
    { id: "4", category: "flights", title: "Mid-week flights", description: "Fly on Tuesdays or Wednesdays for cheaper fares", savings: 20 },
  ];

  const currencies: Currency[] = [
    { code: "INR", symbol: "₹", name: "Indian Rupee", rate: 1 },
    { code: "USD", symbol: "$", name: "US Dollar", rate: 83.5 },
    { code: "EUR", symbol: "€", name: "Euro", rate: 90.2 },
    { code: "GBP", symbol: "£", name: "British Pound", rate: 105.8 },
  ];

  const seasons = [
    { label: "Off Season", multiplier: 0.7 },
    { label: "Shoulder Season", multiplier: 1 },
    { label: "Peak Season", multiplier: 1.5 },
  ];

  const totalPerDay = Object.entries(budgets)
    .filter(([key]) => key !== "flights")
    .reduce((sum, [_, val]) => sum + val, 0);

  const flightCost = includeFlights ? budgets.flights : 0;
  const dailyAdjusted = totalPerDay * seasonMultiplier;
  const totalTrip = (dailyAdjusted * days) + flightCost;

  const applyTravelStyle = (styleId: string) => {
    const style = travelStyles.find(s => s.id === styleId);
    if (!style) return;

    const newBudgets = { ...budgets };
    Object.keys(style.multipliers).forEach(key => {
      if (newBudgets[key] !== undefined) {
        const baseValue = categories.find(c => c.key === key)?.perDay || 0;
        newBudgets[key] = Math.round(baseValue * style.multipliers[key]);
      }
    });
    setBudgets(newBudgets);
    setTravelStyle(styleId);
    toast.success(`Applied ${style.label} travel style`);
  };

  const handleBudgetChange = (key: string, value: number[]) => {
    setBudgets(prev => ({ ...prev, [key]: value[0] }));
  };

  const resetToDefaults = () => {
    const defaults = categories.reduce((acc, cat) => ({
      ...acc,
      [cat.key]: cat.perDay
    }), {});
    setBudgets(defaults);
    setTravelStyle("standard");
    setSeasonMultiplier(1);
    toast.info("Reset to default values");
  };

  const savePlan = () => {
    const plan = {
      id: Date.now(),
      name: `Trip Plan ${savedPlans.length + 1}`,
      date: new Date().toLocaleDateString(),
      days,
      travelers,
      total: totalTrip,
      budgets: { ...budgets },
      travelStyle,
    };
    setSavedPlans([...savedPlans, plan]);
    toast.success("Trip plan saved!");
  };

  const exportToCSV = () => {
    const csvContent = [
      ["Category", "Per Day", "Total", "Percentage"],
      ...categories.map(cat => [
        cat.label,
        `${currency.symbol}${(budgets[cat.key] * currency.rate).toFixed(2)}`,
        `${currency.symbol}${(budgets[cat.key] * days * currency.rate).toFixed(2)}`,
        `${((budgets[cat.key] * days) / totalTrip * 100).toFixed(1)}%`
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `travel-budget-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success("Budget exported to CSV");
  };

  const getSavingsEstimate = () => {
    const tips = savingsTips.filter(tip => budgets[tip.category] > 0);
    const totalSavings = tips.reduce((sum, tip) => {
      const daily = budgets[tip.category] || 0;
      return sum + (daily * days * (tip.savings / 100));
    }, 0);
    return totalSavings;
  };

  useEffect(() => {
    if (travelers < 1) setTravelers(1);
  }, [travelers]);

  return (
    <section className="py-12 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-10 space-y-6">
          <Badge variant="secondary" className="text-sm px-6 py-2 text-primary border-primary">
            <TrendingUp className="h-4 w-4 mr-2" />
            Advanced Budget Planner
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Smart Travel Budget Calculator
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Plan, analyze, and optimize your travel expenses with our intelligent budgeting tool
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="budget" className="space-y-6">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="budget">Budget Setup</TabsTrigger>
                <TabsTrigger value="styles">Travel Styles</TabsTrigger>
                <TabsTrigger value="savings">Savings Tips</TabsTrigger>
              </TabsList>

              <TabsContent value="budget" className="space-y-6">
                <Card className="p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-2 font-medium">
                          <Calendar className="h-5 w-5 text-primary" />
                          Trip Duration
                        </Label>
                        <Badge variant="outline" className="text-lg px-4 py-1">
                          {days} {days === 1 ? "Day" : "Days"}
                        </Badge>
                      </div>
                      <Slider
                        min={1}
                        max={30}
                        step={1}
                        value={[days]}
                        onValueChange={(value) => setDays(value[0])}
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-2 font-medium">
                          <Users className="h-5 w-5 text-primary" />
                          Travelers
                        </Label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                          <Badge variant="outline" className="text-lg px-4 py-1 min-w-[60px]">
                            {travelers}
                          </Badge>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setTravelers(travelers + 1)}
                          >
                            <ChevronUp className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 pt-4">
                    <div className="space-y-3">
                      <Label className="font-medium">Currency</Label>
                      <Select value={currency.code} onValueChange={(value) => {
                        const newCurrency = currencies.find(c => c.code === value);
                        if (newCurrency) setCurrency(newCurrency);
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map((curr) => (
                            <SelectItem key={curr.code} value={curr.code}>
                              {curr.symbol} {curr.name} ({curr.code})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label className="font-medium">Travel Season</Label>
                      <Select value={seasonMultiplier.toString()} onValueChange={(value) => setSeasonMultiplier(parseFloat(value))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select season" />
                        </SelectTrigger>
                        <SelectContent>
                          {seasons.map((season) => (
                            <SelectItem key={season.multiplier} value={season.multiplier.toString()}>
                              {season.label} ({season.multiplier}x)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between pt-6">
                      <Label htmlFor="flights" className="font-medium cursor-pointer">
                        Include Flights
                      </Label>
                      <Switch
                        id="flights"
                        checked={includeFlights}
                        onCheckedChange={setIncludeFlights}
                      />
                    </div>
                  </div>
                </Card>

                {/* Budget Sliders */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-foreground">Budget Categories</h3>
                    <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(!showAdvanced)}>
                      {showAdvanced ? "Show Less" : "Advanced Settings"}
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {categories
                      .filter(cat => showAdvanced || ['accommodation', 'food', 'transport', 'activities'].includes(cat.key))
                      .map((category) => {
                        const Icon = category.icon;
                        return (
                          <div key={category.key} className="space-y-4 p-4 bg-muted/30 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${category.color} bg-opacity-10`}>
                                  <Icon className={`h-5 w-5 ${category.color}`} />
                                </div>
                                <div>
                                  <Label className="font-semibold text-foreground">{category.label}</Label>
                                  <p className="text-xs text-muted-foreground">{category.description}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="font-bold text-foreground flex items-center justify-end">
                                  {currency.symbol}{(budgets[category.key] * currency.rate).toFixed(0)}
                                  <span className="text-xs text-muted-foreground ml-1">/day</span>
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  Total: {currency.symbol}{(budgets[category.key] * days * currency.rate).toFixed(0)}
                                </span>
                              </div>
                            </div>
                            <Slider
                              min={category.min}
                              max={category.max}
                              step={100}
                              value={[budgets[category.key]]}
                              onValueChange={(value) => handleBudgetChange(category.key, value)}
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>Min: {currency.symbol}{category.min}</span>
                              <span>Max: {currency.symbol}{category.max}</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="styles" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Choose Your Travel Style</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {travelStyles.map((style) => {
                      const Icon = style.icon;
                      const isSelected = travelStyle === style.id;
                      return (
                        <Card 
                          key={style.id}
                          className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                            isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                          }`}
                          onClick={() => applyTravelStyle(style.id)}
                        >
                          <div className="flex flex-col items-center text-center space-y-4">
                            <div className={`p-3 rounded-full ${
                              isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'
                            }`}>
                              <Icon className="h-6 w-6" />
                            </div>
                            <div>
                              <h4 className="font-bold text-lg">{style.label}</h4>
                              <p className="text-sm text-muted-foreground mt-2">{style.description}</p>
                            </div>
                            {isSelected && (
                              <Badge className="mt-2">Selected</Badge>
                            )}
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="savings" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Money Saving Tips</h3>
                  <div className="space-y-4">
                    {savingsTips.map((tip) => {
                      const category = categories.find(c => c.key === tip.category);
                      if (!category) return null;
                      
                      const Icon = category.icon;
                      const potentialSavings = (budgets[tip.category] * days * (tip.savings / 100) * currency.rate).toFixed(0);
                      
                      return (
                        <Card key={tip.id} className="p-4 border-l-4 border-l-green-500">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <Icon className={`h-5 w-5 mt-1 ${category.color}`} />
                              <div>
                                <h4 className="font-semibold">{tip.title}</h4>
                                <p className="text-sm text-muted-foreground">{tip.description}</p>
                                <Badge variant="secondary" className="mt-2">
                                  Save up to {tip.savings}%
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-green-600">
                                {currency.symbol}{potentialSavings}
                              </span>
                              <p className="text-xs text-muted-foreground">Potential savings</p>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Panel - Summary & Actions */}
          <div className="space-y-6">
            {/* Summary Card */}
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-foreground">Budget Summary</h3>
                  <Badge variant="secondary" className="text-sm">
                    {travelStyles.find(s => s.id === travelStyle)?.label}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background/80 p-4 rounded-lg border">
                      <p className="text-sm text-muted-foreground">Daily Budget</p>
                      <p className="text-2xl font-bold flex items-center mt-1">
                        {currency.symbol}{(dailyAdjusted * currency.rate).toFixed(0)}
                      </p>
                    </div>
                    <div className="bg-background/80 p-4 rounded-lg border">
                      <p className="text-sm text-muted-foreground">Per Traveler</p>
                      <p className="text-2xl font-bold flex items-center mt-1">
                        {currency.symbol}{((dailyAdjusted * days + flightCost) / travelers * currency.rate).toFixed(0)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-primary text-primary-foreground p-6 rounded-lg shadow-lg">
                    <div className="space-y-2">
                      <p className="text-sm opacity-90">Total Trip Cost</p>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-xs opacity-75">{days} days • {travelers} traveler{travelers > 1 ? 's' : ''}</p>
                        </div>
                        <p className="text-3xl font-bold">
                          {currency.symbol}{(totalTrip * currency.rate).toFixed(0)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="space-y-4 pt-4 border-t">
                  <h4 className="font-semibold text-foreground">Cost Breakdown</h4>
                  <div className="space-y-3">
                    {categories.map((category) => {
                      if (!includeFlights && category.key === "flights") return null;
                      
                      const categoryTotal = budgets[category.key] * (category.key === "flights" ? 1 : days);
                      const percentage = totalTrip > 0 ? (categoryTotal / totalTrip) * 100 : 0;
                      const Icon = category.icon;
                      
                      return (
                        <div key={category.key} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2">
                              <Icon className={`h-4 w-4 ${category.color}`} />
                              {category.label}
                            </span>
                            <span className="font-semibold">
                              {currency.symbol}{(categoryTotal * currency.rate).toFixed(0)}
                            </span>
                          </div>
                          <Progress value={percentage} className="h-2" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Savings Estimate */}
                <Card className="p-4 bg-green-50 border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-green-800">Potential Savings</p>
                      <p className="text-sm text-green-600">Apply our tips to save</p>
                    </div>
                    <p className="text-xl font-bold text-green-700">
                      {currency.symbol}{getSavingsEstimate().toFixed(0)}
                    </p>
                  </div>
                </Card>
              </div>
            </Card>

            {/* Action Buttons */}
            <Card className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full" onClick={savePlan}>
                  <Heart className="h-4 w-4 mr-2" />
                  Save Plan
                </Button>
                <Button variant="outline" className="w-full" onClick={exportToCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full" onClick={resetToDefaults}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button variant="secondary" className="w-full">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </Card>

            {/* Saved Plans */}
            {savedPlans.length > 0 && (
              <Card className="p-6">
                <h4 className="font-semibold mb-4">Saved Plans ({savedPlans.length})</h4>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {savedPlans.map((plan, index) => (
                    <Card key={plan.id} className="p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{plan.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {plan.days}d • {plan.travelers}p • {plan.date}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {currency.symbol}{(plan.total * currency.rate).toFixed(0)}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};