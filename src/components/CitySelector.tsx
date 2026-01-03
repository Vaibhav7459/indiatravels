import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Building2, Landmark, Star, TrendingUp, Filter, X, ChevronUp, ChevronDown } from "lucide-react";

export interface City {
  id: string;
  name: string;
  state: string;
  region: string;
  description: string;
  attractions: number;
  avgBudget: string;
  bestTime: string;
  monument: string;
  tags: string[];
  rating: number;
  popularity: "high" | "medium" | "low";
  heritage: boolean;
  bestFor: string[];
}

// Complete list of Indian cities
const allIndianCities: City[] = [
  // North India
  {
    id: "delhi",
    name: "Delhi",
    state: "Delhi",
    region: "North",
    description: "Capital city with rich Mughal and British heritage, bustling markets, and diverse cuisine",
    attractions: 25,
    avgBudget: "₹7,000-12,000",
    bestTime: "Oct-Mar",
    monument: "Red Fort",
    tags: ["Heritage", "Shopping", "Food", "Historical"],
    rating: 4.7,
    popularity: "high",
    heritage: true,
    bestFor: ["History", "Food", "Shopping", "Family"]
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "North",
    description: "Home to the magnificent Taj Mahal, one of the Seven Wonders of the World",
    attractions: 12,
    avgBudget: "₹5,000-8,000",
    bestTime: "Oct-Mar",
    monument: "Taj Mahal",
    tags: ["Heritage", "Romantic", "Historical"],
    rating: 4.8,
    popularity: "high",
    heritage: true,
    bestFor: ["History", "Romance", "Photography", "Family"]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "North",
    description: "The Pink City, known for its royal palaces, forts, and vibrant culture",
    attractions: 18,
    avgBudget: "₹6,000-10,000",
    bestTime: "Oct-Mar",
    monument: "Hawa Mahal",
    tags: ["Heritage", "Palaces", "Shopping", "Culture"],
    rating: 4.6,
    popularity: "high",
    heritage: true,
    bestFor: ["History", "Culture", "Shopping", "Family"]
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    state: "Rajasthan",
    region: "North",
    description: "The Golden City with majestic sand dunes and intricately carved havelis",
    attractions: 8,
    avgBudget: "₹4,000-7,000",
    bestTime: "Oct-Mar",
    monument: "Jaisalmer Fort",
    tags: ["Desert", "Heritage", "Adventure"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["Adventure", "History", "Photography"]
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "North",
    description: "City of Lakes with beautiful palaces and romantic settings",
    attractions: 10,
    avgBudget: "₹5,000-9,000",
    bestTime: "Sep-Mar",
    monument: "City Palace",
    tags: ["Lakes", "Romantic", "Heritage", "Palaces"],
    rating: 4.7,
    popularity: "high",
    heritage: true,
    bestFor: ["Romance", "History", "Luxury", "Photography"]
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    state: "Rajasthan",
    region: "North",
    description: "The Blue City dominated by the magnificent Mehrangarh Fort",
    attractions: 9,
    avgBudget: "₹4,000-7,000",
    bestTime: "Oct-Mar",
    monument: "Mehrangarh Fort",
    tags: ["Heritage", "Fort", "Culture"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["History", "Culture", "Photography"]
  },
  {
    id: "amritsar",
    name: "Amritsar",
    state: "Punjab",
    region: "North",
    description: "Spiritual center of Sikhism with the magnificent Golden Temple",
    attractions: 7,
    avgBudget: "₹3,000-6,000",
    bestTime: "Oct-Mar",
    monument: "Golden Temple",
    tags: ["Spiritual", "Food", "Historical"],
    rating: 4.6,
    popularity: "medium",
    heritage: true,
    bestFor: ["Spiritual", "Food", "History"]
  },
  {
    id: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    region: "North",
    description: "Queen of Hills with colonial architecture and scenic mountain views",
    attractions: 11,
    avgBudget: "₹5,000-9,000",
    bestTime: "Mar-Jun",
    monument: "Viceregal Lodge",
    tags: ["Hill Station", "Colonial", "Adventure"],
    rating: 4.4,
    popularity: "medium",
    heritage: false,
    bestFor: ["Nature", "Adventure", "Honeymoon", "Family"]
  },
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "North",
    description: "Adventure hub with snow-capped mountains and river rafting",
    attractions: 9,
    avgBudget: "₹4,000-8,000",
    bestTime: "Oct-Jun",
    monument: "Hadimba Temple",
    tags: ["Adventure", "Mountains", "Snow", "Honeymoon"],
    rating: 4.5,
    popularity: "high",
    heritage: false,
    bestFor: ["Adventure", "Honeymoon", "Nature", "Trekking"]
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "North",
    description: "Yoga capital of the world with spiritual retreats and adventure sports",
    attractions: 8,
    avgBudget: "₹3,000-6,000",
    bestTime: "Sep-Nov, Feb-Jun",
    monument: "Lakshman Jhula",
    tags: ["Spiritual", "Adventure", "Yoga", "River"],
    rating: 4.6,
    popularity: "medium",
    heritage: false,
    bestFor: ["Spiritual", "Adventure", "Wellness", "Nature"]
  },

  // South India
  {
    id: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    region: "South",
    description: "Garden City and IT hub with vibrant nightlife and pleasant weather",
    attractions: 15,
    avgBudget: "₹8,000-15,000",
    bestTime: "Oct-Feb",
    monument: "Bangalore Palace",
    tags: ["Modern", "Tech", "Gardens", "Nightlife"],
    rating: 4.5,
    popularity: "high",
    heritage: false,
    bestFor: ["Modern", "Nightlife", "Food", "Business"]
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    region: "South",
    description: "Cultural capital with ancient temples and beautiful beaches",
    attractions: 14,
    avgBudget: "₹6,000-11,000",
    bestTime: "Nov-Feb",
    monument: "Kapaleeshwarar Temple",
    tags: ["Cultural", "Beaches", "Temples", "Food"],
    rating: 4.4,
    popularity: "medium",
    heritage: true,
    bestFor: ["Culture", "Food", "Temples", "Family"]
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    region: "South",
    description: "City of Pearls with iconic landmarks and delicious biryani",
    attractions: 13,
    avgBudget: "₹5,000-10,000",
    bestTime: "Oct-Mar",
    monument: "Charminar",
    tags: ["Heritage", "Food", "Shopping", "Historical"],
    rating: 4.6,
    popularity: "high",
    heritage: true,
    bestFor: ["Food", "History", "Shopping", "Family"]
  },
  {
    id: "kochi",
    name: "Kochi",
    state: "Kerala",
    region: "South",
    description: "Port city with Chinese fishing nets and colonial architecture",
    attractions: 10,
    avgBudget: "₹5,000-9,000",
    bestTime: "Sep-Mar",
    monument: "Chinese Fishing Nets",
    tags: ["Coastal", "Heritage", "Backwaters", "Cultural"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["Beaches", "Culture", "Food", "Relaxation"]
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South",
    description: "Tea plantation hills with misty mountains and wildlife",
    attractions: 7,
    avgBudget: "₹4,000-8,000",
    bestTime: "Sep-May",
    monument: "Mattupetty Dam",
    tags: ["Hill Station", "Tea Gardens", "Nature", "Romantic"],
    rating: 4.7,
    popularity: "medium",
    heritage: false,
    bestFor: ["Nature", "Romance", "Honeymoon", "Photography"]
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    region: "West",
    description: "Financial capital with Bollywood glamour and coastal charm",
    attractions: 18,
    avgBudget: "₹8,000-15,000",
    bestTime: "Nov-Feb",
    monument: "Gateway of India",
    tags: ["Metropolitan", "Beaches", "Nightlife", "Shopping"],
    rating: 4.6,
    popularity: "high",
    heritage: true,
    bestFor: ["Modern", "Nightlife", "Shopping", "Food"]
  },
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    region: "West",
    description: "Beach paradise with Portuguese heritage and vibrant nightlife",
    attractions: 12,
    avgBudget: "₹6,000-12,000",
    bestTime: "Nov-Feb",
    monument: "Basilica of Bom Jesus",
    tags: ["Beaches", "Nightlife", "Heritage", "Party"],
    rating: 4.7,
    popularity: "high",
    heritage: true,
    bestFor: ["Beaches", "Nightlife", "Romance", "Adventure"]
  },
  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    region: "West",
    description: "Oxford of the East with historic forts and educational institutions",
    attractions: 9,
    avgBudget: "₹5,000-9,000",
    bestTime: "Oct-Feb",
    monument: "Shaniwar Wada",
    tags: ["Educational", "Historical", "Modern", "Culture"],
    rating: 4.4,
    popularity: "medium",
    heritage: true,
    bestFor: ["Education", "History", "Family", "Food"]
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    region: "West",
    description: "UNESCO World Heritage City with intricate architecture",
    attractions: 11,
    avgBudget: "₹4,000-8,000",
    bestTime: "Nov-Feb",
    monument: "Sabarmati Ashram",
    tags: ["Heritage", "Textile", "Food", "Historical"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["History", "Culture", "Food", "Shopping"]
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    region: "East",
    description: "Cultural capital with colonial architecture and artistic heritage",
    attractions: 16,
    avgBudget: "₹5,000-9,000",
    bestTime: "Oct-Mar",
    monument: "Victoria Memorial",
    tags: ["Cultural", "Historical", "Food", "Art"],
    rating: 4.6,
    popularity: "high",
    heritage: true,
    bestFor: ["Culture", "Food", "History", "Art"]
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    region: "East",
    description: "Queen of the Himalayas famous for tea gardens and mountain views",
    attractions: 8,
    avgBudget: "₹4,000-7,000",
    bestTime: "Mar-May, Sep-Nov",
    monument: "Batasia Loop",
    tags: ["Hill Station", "Tea Gardens", "Mountains", "Heritage"],
    rating: 4.7,
    popularity: "medium",
    heritage: false,
    bestFor: ["Nature", "Tea", "Photography", "Romance"]
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "North",
    description: "Oldest living city with spiritual ghats along the Ganges",
    attractions: 9,
    avgBudget: "₹3,000-6,000",
    bestTime: "Oct-Mar",
    monument: "Kashi Vishwanath Temple",
    tags: ["Spiritual", "Historical", "Ghats", "Culture"],
    rating: 4.8,
    popularity: "high",
    heritage: true,
    bestFor: ["Spiritual", "Culture", "Photography", "History"]
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    state: "Madhya Pradesh",
    region: "Central",
    description: "UNESCO site famous for intricate temple architecture and sculptures",
    attractions: 5,
    avgBudget: "₹3,000-6,000",
    bestTime: "Oct-Mar",
    monument: "Khajuraho Temples",
    tags: ["UNESCO", "Temples", "Architecture", "Historical"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["History", "Architecture", "Photography", "Culture"]
  },
  {
    id: "bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    region: "Central",
    description: "City of Lakes with a blend of Hindu and Islamic architecture",
    attractions: 8,
    avgBudget: "₹3,000-6,000",
    bestTime: "Oct-Mar",
    monument: "Taj-ul-Masajid",
    tags: ["Lakes", "Heritage", "Historical", "Nature"],
    rating: 4.3,
    popularity: "low",
    heritage: true,
    bestFor: ["Nature", "History", "Family"]
  },
  {
    id: "guwahati",
    name: "Guwahati",
    state: "Assam",
    region: "Northeast",
    description: "Gateway to Northeast with ancient temples on Brahmaputra",
    attractions: 7,
    avgBudget: "₹3,000-6,000",
    bestTime: "Oct-Apr",
    monument: "Kamakhya Temple",
    tags: ["Spiritual", "River", "Temples", "Nature"],
    rating: 4.4,
    popularity: "medium",
    heritage: true,
    bestFor: ["Spiritual", "Nature", "Culture", "Adventure"]
  },
  {
    id: "mysore",
    name: "Mysore",
    state: "Karnataka",
    region: "South",
    description: "City of Palaces known for silk, sandalwood, and Dasara festival",
    attractions: 9,
    avgBudget: "₹4,000-7,000",
    bestTime: "Oct-Feb",
    monument: "Mysore Palace",
    tags: ["Palaces", "Cultural", "Heritage", "Shopping"],
    rating: 4.6,
    popularity: "medium",
    heritage: true,
    bestFor: ["Culture", "History", "Shopping", "Family"]
  },
  {
    id: "pondicherry",
    name: "Pondicherry",
    state: "Puducherry",
    region: "South",
    description: "French colonial town with beaches and spiritual retreats",
    attractions: 8,
    avgBudget: "₹4,000-8,000",
    bestTime: "Oct-Mar",
    monument: "Aurobindo Ashram",
    tags: ["Beaches", "Colonial", "Spiritual", "French"],
    rating: 4.5,
    popularity: "medium",
    heritage: true,
    bestFor: ["Beaches", "Relaxation", "Culture", "Food"]
  },
  // Add more cities as needed...
];

// All unique states and regions
const allStates = Array.from(new Set(allIndianCities.map(city => city.state))).sort();
const allRegions = Array.from(new Set(allIndianCities.map(city => city.region))).sort();
const allTags = Array.from(new Set(allIndianCities.flatMap(city => city.tags))).sort();
const bestForOptions = Array.from(new Set(allIndianCities.flatMap(city => city.bestFor))).sort();

export const CitySelector = ({ onCitySelect }: { onCitySelect: (city: City) => void }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [selectedBestFor, setSelectedBestFor] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  // Filter cities based on search and filters
  const filteredCities = useMemo(() => {
    return allIndianCities.filter(city => {
      const matchesSearch = searchTerm === "" || 
        city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRegion = selectedRegion === "all" || city.region === selectedRegion;
      const matchesState = selectedState === "all" || city.state === selectedState;
      const matchesTag = selectedTag === "all" || city.tags.includes(selectedTag);
      const matchesBestFor = selectedBestFor === "all" || city.bestFor.includes(selectedBestFor);

      return matchesSearch && matchesRegion && matchesState && matchesTag && matchesBestFor;
    });
  }, [searchTerm, selectedRegion, selectedState, selectedTag, selectedBestFor]);

  const clearFilters = () => {
    setSelectedRegion("all");
    setSelectedState("all");
    setSelectedTag("all");
    setSelectedBestFor("all");
    setSearchTerm("");
  };

  const getPopularityColor = (popularity: "high" | "medium" | "low") => {
    switch (popularity) {
      case "high": return "bg-red-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getPopularityText = (popularity: "high" | "medium" | "low") => {
    switch (popularity) {
      case "high": return "Very Popular";
      case "medium": return "Popular";
      case "low": return "Less Crowded";
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-10 space-y-6">
          <Badge variant="secondary" className="text-sm px-6 py-2 text-primary border-primary">
            <TrendingUp className="h-4 w-4 mr-2" />
            Explore India
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Discover Incredible Indian Cities
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From Himalayan peaks to coastal beaches, explore India's diverse destinations
          </p>
        </div>

        {/* Search and Filter Bar */}
        <Card className="p-6 mb-8">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search cities by name, state, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 py-6 text-base"
              />
            </div>

            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
                {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
              
              {(selectedRegion !== "all" || selectedState !== "all" || selectedTag !== "all" || selectedBestFor !== "all") && (
                <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
                  <X className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              )}
            </div>

            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Region</Label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Regions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      {allRegions.map(region => (
                        <SelectItem key={region} value={region}>{region}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">State</Label>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="All States" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {allStates.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Category</Label>
                  <Select value={selectedTag} onValueChange={setSelectedTag}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {allTags.map(tag => (
                        <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Best For</Label>
                  <Select value={selectedBestFor} onValueChange={setSelectedBestFor}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Travel Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Travel Types</SelectItem>
                      {bestForOptions.map(option => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold">
              {filteredCities.length} Cities Found
              {selectedRegion !== "all" && ` in ${selectedRegion}`}
              {selectedState !== "all" && `, ${selectedState}`}
            </h3>
            <p className="text-sm text-muted-foreground">
              {selectedTag !== "all" && `Filtered by: ${selectedTag}`}
              {selectedBestFor !== "all" && ` • Best for: ${selectedBestFor}`}
            </p>
          </div>
          
          <Tabs defaultValue="grid" className="w-auto">
            <TabsList>
              <TabsTrigger value="grid">Grid View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Cities Grid */}
        {filteredCities.length === 0 ? (
          <Card className="p-12 text-center">
            <Landmark className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No cities found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
            <Button onClick={clearFilters}>Clear All Filters</Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city) => (
              <Card
                key={city.id}
                onClick={() => onCitySelect(city)}
                className="group cursor-pointer overflow-hidden bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border relative"
              >
                {/* Popularity Indicator */}
                <div className={`absolute top-4 right-4 ${getPopularityColor(city.popularity)} text-white text-xs px-3 py-1 rounded-full`}>
                  {getPopularityText(city.popularity)}
                </div>

                {/* Heritage Badge */}
                {city.heritage && (
                  <Badge className="absolute top-4 left-4 bg-yellow-100 text-yellow-800 border-yellow-300">
                    UNESCO Heritage
                  </Badge>
                )}

                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                          {city.name}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <MapPin className="h-4 w-4" />
                          <span>{city.state}</span>
                          <Badge variant="outline" className="ml-2 text-xs">
                            {city.region}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{city.rating}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {city.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {city.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {city.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{city.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Key Info Grid */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center space-y-1">
                      <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                        <Building2 className="h-3 w-3" />
                        <span>Attractions</span>
                      </div>
                      <p className="font-semibold text-card-foreground">{city.attractions}+</p>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <p className="text-xs text-muted-foreground">Avg. Budget</p>
                      <p className="font-semibold text-card-foreground">{city.avgBudget}</p>
                    </div>
                    
                    <div className="text-center space-y-1">
                      <p className="text-xs text-muted-foreground">Best Time</p>
                      <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                        {city.bestTime}
                      </Badge>
                    </div>
                  </div>

                  {/* Best For */}
                  <div className="pt-2">
                    <p className="text-xs text-muted-foreground mb-2">Best for:</p>
                    <div className="flex flex-wrap gap-1">
                      {city.bestFor.slice(0, 3).map(item => (
                        <Badge key={item} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Iconic Monument */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Landmark className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Iconic Monument:</span>
                      </div>
                      <span className="text-sm text-muted-foreground font-semibold">
                        {city.monument}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Footer Stats */}
        {filteredCities.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">{allIndianCities.length}</p>
                <p className="text-sm text-muted-foreground">Total Cities</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">{allStates.length}</p>
                <p className="text-sm text-muted-foreground">States & UTs</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">
                  {allIndianCities.filter(c => c.heritage).length}
                </p>
                <p className="text-sm text-muted-foreground">Heritage Cities</p>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">{allRegions.length}</p>
                <p className="text-sm text-muted-foreground">Regions</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};