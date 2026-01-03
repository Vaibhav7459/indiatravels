import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Clock, 
  MapPin, 
  Sunrise, 
  Sun, 
  Sunset,
  Camera,
  Coffee,
  ShoppingBag,
  Utensils,
  Landmark,
  Mountain,
  Trees,
  Ship,
  Train,
  Car,
  Church,
  Mountain as Hiking,
  Waves,
  Castle,
  Palette,
  Music
} from "lucide-react";
import { City } from "./CitySelector";

interface ItineraryItem {
  time: string;
  title: string;
  location: string;
  description: string;
  duration: string;
  icon: any;
  period: "morning" | "afternoon" | "evening";
}

const getItinerary = (cityId: string): Record<string, ItineraryItem[]> => {
  const itineraries: Record<string, Record<string, ItineraryItem[]>> = {
    // North India
    delhi: {
      day1: [
        { time: "7:00 AM", title: "Red Fort at Sunrise", location: "Red Fort", description: "Visit this UNESCO site as it opens to avoid crowds", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "10:30 AM", title: "Jama Masjid", location: "Chandni Chowk", description: "Explore India's largest mosque and surrounding area", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "1:00 PM", title: "Lunch in Old Delhi", location: "Paranthe Wali Gali", description: "Authentic Delhi street food experience", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "India Gate & Rajpath", location: "Central Delhi", description: "Evening walk around iconic war memorial", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Qutub Minar", location: "Mehrauli", description: "Visit the world's tallest brick minaret", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "12:00 PM", title: "Lotus Temple", location: "Bahapur", description: "Experience the serene Bahá'í House of Worship", duration: "2 hours", icon: Church, period: "afternoon" },
        { time: "3:00 PM", title: "Humayun's Tomb", location: "Nizamuddin", description: "UNESCO site and precursor to Taj Mahal", duration: "2 hours", icon: Camera, period: "afternoon" },
        { time: "6:00 PM", title: "Dilli Haat Shopping", location: "INA Market", description: "Handicrafts from all over India", duration: "3 hours", icon: ShoppingBag, period: "evening" }
      ],
      day3: [
        { time: "10:00 AM", title: "National Museum", location: "Janpath", description: "Explore India's largest museum", duration: "4 hours", icon: Palette, period: "morning" },
        { time: "3:00 PM", title: "Akshardham Temple", location: "Noida Link Road", description: "Marvel at modern Hindu temple complex", duration: "3 hours", icon: Landmark, period: "afternoon" },
        { time: "7:00 PM", title: "Connaught Place", location: "CP", description: "Dinner and evening stroll", duration: "3 hours", icon: Coffee, period: "evening" }
      ]
    },
    agra: {
      day1: [
        { time: "6:00 AM", title: "Taj Mahal at Sunrise", location: "Taj Mahal", description: "Experience the breathtaking beauty with fewer crowds", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Breakfast Break", location: "Local Restaurant", description: "Enjoy authentic North Indian breakfast", duration: "1 hour", icon: Coffee, period: "morning" },
        { time: "12:00 PM", title: "Agra Fort Exploration", location: "Agra Fort", description: "Discover the magnificent red sandstone fort", duration: "2 hours", icon: Camera, period: "afternoon" },
        { time: "5:00 PM", title: "Mehtab Bagh Sunset", location: "Mehtab Bagh", description: "View Taj Mahal from across the river at sunset", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "8:00 AM", title: "Fatehpur Sikri Visit", location: "Fatehpur Sikri", description: "Explore the abandoned Mughal city", duration: "4 hours", icon: MapPin, period: "morning" },
        { time: "2:00 PM", title: "Shopping & Souvenirs", location: "Sadar Bazaar", description: "Shop for marble handicrafts and leather goods", duration: "3 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "6:00 PM", title: "Itimad-ud-Daulah", location: "Baby Taj", description: "Visit the tomb often called 'Baby Taj'", duration: "1.5 hours", icon: Sunset, period: "evening" }
      ]
    },
    jaipur: {
      day1: [
        { time: "8:00 AM", title: "Amber Fort Visit", location: "Amber Fort", description: "Explore the majestic hilltop fort with its mirror palace", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "12:00 PM", title: "Traditional Rajasthani Lunch", location: "Old City", description: "Savor authentic dal baati churma", duration: "1.5 hours", icon: Coffee, period: "afternoon" },
        { time: "2:00 PM", title: "City Palace & Jantar Mantar", location: "Pink City", description: "Visit royal palace and astronomical observatory", duration: "3 hours", icon: Camera, period: "afternoon" },
        { time: "6:00 PM", title: "Hawa Mahal at Sunset", location: "Hawa Mahal", description: "Photograph the Palace of Winds in golden hour", duration: "1.5 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Nahargarh Fort", location: "Aravalli Hills", description: "Enjoy panoramic city views from hilltop fort", duration: "3 hours", icon: MapPin, period: "morning" },
        { time: "1:00 PM", title: "Albert Hall Museum", location: "Ram Niwas Garden", description: "Explore Rajasthan's oldest museum", duration: "2 hours", icon: Palette, period: "afternoon" },
        { time: "3:00 PM", title: "Bazaar Shopping", location: "Johari Bazaar", description: "Shop for textiles, jewelry, and handicrafts", duration: "4 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "8:00 PM", title: "Cultural Show & Dinner", location: "Chokhi Dhani", description: "Traditional Rajasthani village experience", duration: "3 hours", icon: Music, period: "evening" }
      ]
    },
    jaisalmer: {
      day1: [
        { time: "7:00 AM", title: "Jaisalmer Fort Sunrise", location: "Sonar Quila", description: "Explore the living fort as the city wakes up", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "11:00 AM", title: "Patwon Ki Haveli", location: "Jaisalmer Fort", description: "Visit intricately carved merchant mansions", duration: "2 hours", icon: Castle, period: "morning" },
        { time: "2:00 PM", title: "Desert Lunch", location: "Local Restaurant", description: "Traditional Rajasthani thali", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "5:00 PM", title: "Desert Safari", location: "Sam Sand Dunes", description: "Camel ride and sunset in Thar Desert", duration: "4 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Gadisar Lake", location: "Jaisalmer", description: "Visit historic water conservation lake", duration: "2 hours", icon: Waves, period: "morning" },
        { time: "12:00 PM", title: "Desert Cultural Centre", location: "Jaisalmer", description: "Learn about local art and culture", duration: "2 hours", icon: Palette, period: "afternoon" },
        { time: "3:00 PM", title: "Shopping in Markets", location: "Sadar Bazaar", description: "Shop for embroidery and leather items", duration: "3 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "7:00 PM", title: "Folk Music Evening", location: "Desert Camp", description: "Traditional music under the stars", duration: "3 hours", icon: Music, period: "evening" }
      ]
    },
    udaipur: {
      day1: [
        { time: "7:00 AM", title: "City Palace Sunrise", location: "City Palace", description: "Visit the largest palace complex in Rajasthan", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "11:00 AM", title: "Boat Ride on Lake Pichola", location: "Lake Pichola", description: "Views of Lake Palace and Jag Mandir", duration: "1.5 hours", icon: Ship, period: "morning" },
        { time: "2:00 PM", title: "Saheliyon Ki Bari", location: "Udaipur", description: "Explore the royal garden of maids", duration: "1.5 hours", icon: Trees, period: "afternoon" },
        { time: "6:00 PM", title: "Sunset at Monsoon Palace", location: "Sajjangarh Palace", description: "Panoramic city views at sunset", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Jagdish Temple", location: "City Center", description: "Visit the large Hindu temple", duration: "1.5 hours", icon: Landmark, period: "morning" },
        { time: "11:00 AM", title: "Fateh Sagar Lake", location: "Udaipur", description: "Drive around the beautiful lake", duration: "2 hours", icon: Waves, period: "morning" },
        { time: "2:00 PM", title: "Traditional Cooking Class", location: "Heritage Hotel", description: "Learn to cook Rajasthani dishes", duration: "3 hours", icon: Utensils, period: "afternoon" },
        { time: "7:00 PM", title: "Cultural Dance Show", location: "Bagore Ki Haveli", description: "Traditional Rajasthani folk dances", duration: "2 hours", icon: Music, period: "evening" }
      ]
    },
    jodhpur: {
      day1: [
        { time: "8:00 AM", title: "Mehrangarh Fort", location: "Jodhpur", description: "Explore one of India's largest forts", duration: "3 hours", icon: Castle, period: "morning" },
        { time: "12:00 PM", title: "Jaswant Thada", location: "Near Mehrangarh Fort", description: "Visit the white marble memorial", duration: "1 hour", icon: Camera, period: "afternoon" },
        { time: "2:00 PM", title: "Lunch in Blue City", location: "Old City", description: "Local cuisine in traditional setting", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "5:00 PM", title: "Clock Tower & Sardar Market", location: "Old City", description: "Explore vibrant markets", duration: "3 hours", icon: ShoppingBag, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Umaid Bhawan Palace", location: "Jodhpur", description: "Visit part museum, part luxury hotel", duration: "2 hours", icon: Castle, period: "morning" },
        { time: "12:00 PM", title: "Mandore Gardens", location: "Mandore", description: "Ancient capital ruins and gardens", duration: "2 hours", icon: Trees, period: "afternoon" },
        { time: "4:00 PM", title: "Bishnoi Village Safari", location: "Outskirts", description: "Experience rural Rajasthan culture", duration: "4 hours", icon: Car, period: "evening" }
      ]
    },
    amritsar: {
      day1: [
        { time: "4:00 AM", title: "Golden Temple at Amrit Vela", location: "Golden Temple", description: "Experience spiritual morning prayers", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "8:00 AM", title: "Community Kitchen (Langar)", location: "Golden Temple", description: "Participate in preparing or serving food", duration: "2 hours", icon: Utensils, period: "morning" },
        { time: "12:00 PM", title: "Jallianwala Bagh", location: "Near Golden Temple", description: "Visit historic memorial garden", duration: "1.5 hours", icon: Landmark, period: "afternoon" },
        { time: "5:00 PM", title: "Wagah Border Ceremony", location: "India-Pakistan Border", description: "Experience patriotic ceremony", duration: "4 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "10:00 AM", title: "Partition Museum", location: "Town Hall", description: "Learn about India's partition history", duration: "2 hours", icon: Palette, period: "morning" },
        { time: "1:00 PM", title: "Amritsari Food Tour", location: "Various locations", description: "Taste authentic Punjabi cuisine", duration: "3 hours", icon: Coffee, period: "afternoon" },
        { time: "5:00 PM", title: "Shopping for Phulkari", location: "Hall Bazaar", description: "Shop for traditional embroidery", duration: "2 hours", icon: ShoppingBag, period: "evening" },
        { time: "8:00 PM", title: "Golden Temple Night View", location: "Golden Temple", description: "See the temple illuminated at night", duration: "1.5 hours", icon: Sunset, period: "evening" }
      ]
    },
    shimla: {
      day1: [
        { time: "7:00 AM", title: "Morning Walk on The Ridge", location: "The Ridge", description: "Fresh mountain air and views", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Viceregal Lodge", location: "Observatory Hill", description: "British-era summer residence", duration: "2 hours", icon: Castle, period: "morning" },
        { time: "1:00 PM", title: "Lunch at Mall Road", location: "Mall Road", description: "Try local Himachali dishes", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Jakhu Temple", location: "Jakhu Hill", description: "Temple with hundreds of monkeys", duration: "2 hours", icon: Landmark, period: "afternoon" }
      ],
      day2: [
        { time: "8:00 AM", title: "Kufri Day Trip", location: "Kufri", description: "Visit the hill station and adventure park", duration: "5 hours", icon: Mountain, period: "morning" },
        { time: "2:00 PM", title: "Shimla Heritage Walk", location: "Lower Bazaar", description: "Explore colonial architecture", duration: "3 hours", icon: Camera, period: "afternoon" },
        { time: "6:00 PM", title: "Shopping for Shawls", location: "Lakkar Bazaar", description: "Wooden crafts and woolen items", duration: "2 hours", icon: ShoppingBag, period: "evening" }
      ]
    },
    manali: {
      day1: [
        { time: "7:00 AM", title: "Hadimba Temple", location: "Manali", description: "Ancient temple in cedar forest", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Vashisht Hot Springs", location: "Vashisht Village", description: "Natural sulphur springs and temple", duration: "2 hours", icon: Waves, period: "morning" },
        { time: "1:00 PM", title: "Old Manali Exploration", location: "Old Manali", description: "Hippie cafes and Tibetan culture", duration: "3 hours", icon: Coffee, period: "afternoon" },
        { time: "5:00 PM", title: "Sunset at Solang Valley", location: "Solang Valley", description: "Mountain views and adventure sports", duration: "3 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "6:00 AM", title: "Rohtang Pass Day Trip", location: "Rohtang Pass", description: "High mountain pass with snow views", duration: "8 hours", icon: Mountain, period: "morning" },
        { time: "4:00 PM", title: "Tibetan Monastery", location: "Manali", description: "Visit Buddhist monastery", duration: "1.5 hours", icon: Landmark, period: "afternoon" },
        { time: "7:00 PM", title: "Mall Road Shopping", location: "The Mall", description: "Local handicrafts and woolens", duration: "2 hours", icon: ShoppingBag, period: "evening" }
      ]
    },
    rishikesh: {
      day1: [
        { time: "5:00 AM", title: "Morning Ganga Aarti", location: "Triveni Ghat", description: "Spiritual river ceremony at sunrise", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "8:00 AM", title: "Yoga Class", location: "Yoga Ashram", description: "Traditional yoga by the Ganges", duration: "2 hours", icon: Hiking, period: "morning" },
        { time: "11:00 AM", title: "Lakshman Jhula", location: "Rishikesh", description: "Walk across iconic suspension bridge", duration: "1.5 hours", icon: Camera, period: "morning" },
        { time: "2:00 PM", title: "River Rafting", location: "Ganges River", description: "Adventure sports on the river", duration: "3 hours", icon: Waves, period: "afternoon" }
      ],
      day2: [
        { time: "7:00 AM", title: "Beatles Ashram", location: "Maharishi Mahesh Yogi Ashram", description: "Where Beatles learned meditation", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "10:00 AM", title: "Neer Garh Waterfall", location: "Near Rishikesh", description: "Trek to beautiful waterfall", duration: "3 hours", icon: Trees, period: "morning" },
        { time: "3:00 PM", title: "Evening Aarti", location: "Parmarth Niketan", description: "Largest Ganga Aarti ceremony", duration: "2 hours", icon: Sunset, period: "evening" },
        { time: "7:00 PM", title: "Vegetarian Food Tour", location: "Rishikesh", description: "Sample local vegetarian cuisine", duration: "2 hours", icon: Utensils, period: "evening" }
      ]
    },

    // South India
    bangalore: {
      day1: [
        { time: "9:00 AM", title: "Bangalore Palace", location: "Palace Road", description: "Tudor-style palace and grounds", duration: "2 hours", icon: Castle, period: "morning" },
        { time: "12:00 PM", title: "Cubbon Park", location: "CBD", description: "Lush green park in city center", duration: "2 hours", icon: Trees, period: "afternoon" },
        { time: "3:00 PM", title: "Visvesvaraya Museum", location: "Kasturba Road", description: "Science and technology museum", duration: "2 hours", icon: Palette, period: "afternoon" },
        { time: "7:00 PM", title: "MG Road & Brigade Road", location: "Central Bangalore", description: "Shopping and nightlife", duration: "3 hours", icon: ShoppingBag, period: "evening" }
      ],
      day2: [
        { time: "8:00 AM", title: "Lalbagh Botanical Garden", location: "Lalbagh", description: "Historic botanical garden", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "12:00 PM", title: "Innovation Hub Tour", location: "IT Corridor", description: "Visit tech campuses and startups", duration: "4 hours", icon: Camera, period: "afternoon" },
        { time: "6:00 PM", title: "Craft Brewery Tour", location: "Indiranagar", description: "Sample Bangalore's craft beers", duration: "3 hours", icon: Coffee, period: "evening" }
      ]
    },
    chennai: {
      day1: [
        { time: "7:00 AM", title: "Marina Beach Walk", location: "Marina Beach", description: "Morning walk on India's longest beach", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Kapaleeshwarar Temple", location: "Mylapore", description: "Ancient Dravidian architecture", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "1:00 PM", title: "Traditional Lunch", location: "Mylapore", description: "Authentic Tamil Brahmin cuisine", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Fort St. George", location: "Chennai", description: "First British fortress in India", duration: "2 hours", icon: Castle, period: "afternoon" }
      ],
      day2: [
        { time: "9:00 AM", title: "Mahabalipuram Day Trip", location: "Mahabalipuram", description: "UNESCO rock-cut temples and shore temple", duration: "6 hours", icon: Car, period: "morning" },
        { time: "4:00 PM", title: "Crafts Shopping", location: "Pondy Bazaar", description: "Silk saris and handicrafts", duration: "3 hours", icon: ShoppingBag, period: "evening" },
        { time: "7:00 PM", title: "Bharatanatyam Performance", location: "Kalakshetra", description: "Traditional dance performance", duration: "2 hours", icon: Music, period: "evening" }
      ]
    },
    hyderabad: {
      day1: [
        { time: "9:00 AM", title: "Charminar", location: "Old City", description: "Iconic monument and mosque", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "12:00 PM", title: "Laad Bazaar", location: "Near Charminar", description: "Traditional bangle market", duration: "2 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "3:00 PM", title: "Golconda Fort", location: "Hyderabad", description: "Historic fort with sound and light show", duration: "4 hours", icon: Castle, period: "afternoon" },
        { time: "8:00 PM", title: "Hyderabadi Biryani Dinner", location: "Various locations", description: "Sample world-famous biryani", duration: "2 hours", icon: Utensils, period: "evening" }
      ],
      day2: [
        { time: "10:00 AM", title: "Salar Jung Museum", location: "Hyderabad", description: "One of India's national museums", duration: "3 hours", icon: Palette, period: "morning" },
        { time: "2:00 PM", title: "Hussain Sagar Lake", location: "Hyderabad", description: "Buddha statue and boating", duration: "2 hours", icon: Waves, period: "afternoon" },
        { time: "5:00 PM", title: "Pearl Shopping", location: "Pearl District", description: "Hyderabad is famous for pearls", duration: "2 hours", icon: ShoppingBag, period: "evening" },
        { time: "8:00 PM", title: "IT Corridor Visit", location: "HITEC City", description: "Modern Hyderabad's tech hub", duration: "2 hours", icon: Camera, period: "evening" }
      ]
    },
    kochi: {
      day1: [
        { time: "8:00 AM", title: "Chinese Fishing Nets", location: "Fort Kochi", description: "Iconic shore fishing method", duration: "1.5 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Fort Kochi Heritage Walk", location: "Fort Kochi", description: "Colonial architecture and streets", duration: "3 hours", icon: Camera, period: "morning" },
        { time: "2:00 PM", title: "Kerala Lunch", location: "Fort Kochi", description: "Authentic Kerala cuisine", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Jewish Synagogue", location: "Jew Town", description: "Historical Jewish community site", duration: "1 hour", icon: Landmark, period: "afternoon" }
      ],
      day2: [
        { time: "7:00 AM", title: "Backwaters Day Trip", location: "Alleppey", description: "Houseboat cruise through backwaters", duration: "10 hours", icon: Ship, period: "morning" },
        { time: "7:00 PM", title: "Kathakali Performance", location: "Kerala Kathakali Centre", description: "Traditional dance-drama", duration: "2 hours", icon: Music, period: "evening" }
      ]
    },
    munnar: {
      day1: [
        { time: "6:00 AM", title: "Sunrise at Top Station", location: "Munnar", description: "Viewpoint with panoramic sunrise", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Tea Museum", location: "Munnar", description: "Learn about tea production", duration: "2 hours", icon: Coffee, period: "morning" },
        { time: "1:00 PM", title: "Tea Garden Walk", location: "Kolukkumalai Tea Estate", description: "Walk through working tea plantation", duration: "3 hours", icon: Trees, period: "afternoon" },
        { time: "5:00 PM", title: "Echo Point", location: "Munnar", description: "Natural echo phenomenon", duration: "1.5 hours", icon: Camera, period: "evening" }
      ],
      day2: [
        { time: "8:00 AM", title: "Mattupetty Dam", location: "Munnar", description: "Dam with boating facilities", duration: "2 hours", icon: Waves, period: "morning" },
        { time: "11:00 AM", title: "Elephant Park", location: "Munnar", description: "See elephants in natural habitat", duration: "2 hours", icon: Trees, period: "morning" },
        { time: "2:00 PM", title: "Spice Garden Visit", location: "Munnar", description: "Learn about spice cultivation", duration: "2 hours", icon: Utensils, period: "afternoon" },
        { time: "5:00 PM", title: "Sunset Photography", location: "Pothamedu Viewpoint", description: "Best sunset views over tea gardens", duration: "2 hours", icon: Sunset, period: "evening" }
      ]
    },

    // West India
    mumbai: {
      day1: [
        { time: "7:00 AM", title: "Gateway of India", location: "Colaba", description: "Start your day at Mumbai's iconic monument", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Marine Drive Walk", location: "Marine Drive", description: "Stroll along the famous seafront", duration: "2 hours", icon: Sun, period: "morning" },
        { time: "1:00 PM", title: "Lunch at Colaba", location: "Colaba Causeway", description: "Enjoy diverse cuisine", duration: "1.5 hours", icon: Coffee, period: "afternoon" },
        { time: "6:00 PM", title: "Sunset at Worli Sea Face", location: "Worli", description: "Watch spectacular sunset", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Elephanta Caves", location: "Elephanta Island", description: "UNESCO World Heritage cave temples", duration: "5 hours", icon: MapPin, period: "morning" },
        { time: "4:00 PM", title: "Street Food Tour", location: "Mohammed Ali Road", description: "Famous street food scene", duration: "3 hours", icon: Coffee, period: "evening" },
        { time: "8:00 PM", title: "Bollywood Tour", location: "Film City", description: "Behind-the-scenes of Indian cinema", duration: "3 hours", icon: Camera, period: "evening" }
      ]
    },
    goa: {
      day1: [
        { time: "7:00 AM", title: "Beach Sunrise Yoga", location: "Calangute Beach", description: "Morning yoga session on beach", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "10:00 AM", title: "Anjuna Flea Market", location: "Anjuna Beach", description: "Famous weekly market", duration: "3 hours", icon: ShoppingBag, period: "morning" },
        { time: "2:00 PM", title: "Portuguese Lunch", location: "Fontainhas", description: "Goan-Portuguese fusion cuisine", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "5:00 PM", title: "Fort Aguada Sunset", location: "Fort Aguada", description: "17th-century Portuguese fort", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Basilica of Bom Jesus", location: "Old Goa", description: "UNESCO site with St. Francis Xavier", duration: "2 hours", icon: Church, period: "morning" },
        { time: "12:00 PM", title: "Spice Plantation Tour", location: "Ponda", description: "Tour working spice farm", duration: "4 hours", icon: Trees, period: "afternoon" },
        { time: "6:00 PM", title: "Dolphin Watching", location: "Various beaches", description: "Boat trip to see dolphins", duration: "2 hours", icon: Waves, period: "evening" },
        { time: "9:00 PM", title: "Beach Party", location: "Baga Beach", description: "Goa's famous nightlife", duration: "4 hours", icon: Music, period: "evening" }
      ]
    },
    pune: {
      day1: [
        { time: "8:00 AM", title: "Shaniwar Wada", location: "Pune", description: "Historic fortification of Peshwas", duration: "2 hours", icon: Castle, period: "morning" },
        { time: "11:00 AM", title: "Aga Khan Palace", location: "Pune", description: "Where Gandhi was imprisoned", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "2:00 PM", title: "Pune Street Food", location: "FC Road", description: "Try local Maharashtrian snacks", duration: "2 hours", icon: Utensils, period: "afternoon" },
        { time: "5:00 PM", title: "Sinhagad Fort Sunset", location: "Sinhagad", description: "Hill fort with panoramic views", duration: "3 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Dagdusheth Temple", location: "Pune", description: "Famous Ganpati temple", duration: "1.5 hours", icon: Landmark, period: "morning" },
        { time: "11:00 AM", title: "University Campus Tour", location: "Pune University", description: "Beautiful educational campus", duration: "2 hours", icon: Camera, period: "morning" },
        { time: "2:00 PM", title: "Shopping for Paithani", location: "Tulsi Baug", description: "Traditional silk saris", duration: "3 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "6:00 PM", title: "Koregaon Park", location: "Pune", description: "Trendy restaurants and cafes", duration: "3 hours", icon: Coffee, period: "evening" }
      ]
    },
    ahmedabad: {
      day1: [
        { time: "8:00 AM", title: "Sabarmati Ashram", location: "Ahmedabad", description: "Gandhi's residence and freedom struggle hub", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "12:00 PM", title: "Gujarati Thali Lunch", location: "Old City", description: "Authentic vegetarian meal", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "2:00 PM", title: "Sidi Saiyyed Mosque", location: "Ahmedabad", description: "Famous for stone lattice work", duration: "1 hour", icon: Landmark, period: "afternoon" },
        { time: "4:00 PM", title: "Law Garden Market", location: "Ahmedabad", description: "Traditional handicrafts market", duration: "2 hours", icon: ShoppingBag, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Adalaj Stepwell", location: "Adalaj", description: "Intricately carved stepwell", duration: "2 hours", icon: Camera, period: "morning" },
        { time: "12:00 PM", title: "Science City", location: "Ahmedabad", description: "Interactive science museum", duration: "3 hours", icon: Palette, period: "afternoon" },
        { time: "4:00 PM", title: "Kankaria Lake", location: "Ahmedabad", description: "Recreational lakefront development", duration: "3 hours", icon: Waves, period: "evening" },
        { time: "7:00 PM", title: "Night Food Tour", location: "Manek Chowk", description: "Street food that transforms at night", duration: "2 hours", icon: Coffee, period: "evening" }
      ]
    },

    // East India
    kolkata: {
      day1: [
        { time: "7:00 AM", title: "Howrah Bridge & Ganges", location: "Kolkata", description: "Morning walk and boat ride", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "11:00 AM", title: "Victoria Memorial", location: "Kolkata", description: "Iconic marble building and museum", duration: "3 hours", icon: Castle, period: "morning" },
        { time: "3:00 PM", title: "Indian Museum", location: "Park Street", description: "Oldest museum in India", duration: "2 hours", icon: Palette, period: "afternoon" },
        { time: "6:00 PM", title: "Park Street Evening", location: "Park Street", description: "Historic street with cafes", duration: "3 hours", icon: Coffee, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Dakshineswar Temple", location: "Kolkata", description: "Famous Kali temple on Ganges", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "12:00 PM", title: "Kolkata Tram Ride", location: "Various routes", description: "Heritage tram system", duration: "1.5 hours", icon: Train, period: "afternoon" },
        { time: "2:00 PM", title: "College Street Book Market", location: "College Street", description: "World's largest second-hand book market", duration: "3 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "7:00 PM", title: "Kolkata Bengali Dinner", location: "Various locations", description: "Authentic Bengali cuisine", duration: "2 hours", icon: Utensils, period: "evening" }
      ]
    },
    darjeeling: {
      day1: [
        { time: "4:00 AM", title: "Tiger Hill Sunrise", location: "Tiger Hill", description: "View sunrise over Kanchenjunga", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "8:00 AM", title: "Darjeeling Himalayan Railway", location: "Darjeeling", description: "Toy train ride through town", duration: "1.5 hours", icon: Train, period: "morning" },
        { time: "10:00 AM", title: "Tea Estate Tour", location: "Happy Valley Tea Estate", description: "See tea production process", duration: "2 hours", icon: Coffee, period: "morning" },
        { time: "3:00 PM", title: "Padmaja Naidu Zoo", location: "Darjeeling", description: "High altitude zoo with snow leopards", duration: "2 hours", icon: Trees, period: "afternoon" }
      ],
      day2: [
        { time: "9:00 AM", title: "Peace Pagoda", location: "Darjeeling", description: "Japanese Buddhist stupa", duration: "1.5 hours", icon: Landmark, period: "morning" },
        { time: "11:00 AM", title: "Observatory Hill", location: "Darjeeling", description: "Sacred site with panoramic views", duration: "1.5 hours", icon: Camera, period: "morning" },
        { time: "2:00 PM", title: "Shopping for Tea", location: "Darjeeling", description: "Buy authentic Darjeeling tea", duration: "2 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "5:00 PM", title: "Sunset at Mall Road", location: "The Mall", description: "Evening stroll and shopping", duration: "2 hours", icon: Sunset, period: "evening" }
      ]
    },
    varanasi: {
      day1: [
        { time: "5:00 AM", title: "Morning Ganga Aarti", location: "Dashashwamedh Ghat", description: "Sunrise ceremony on the Ganges", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "8:00 AM", title: "Boat Ride on Ganges", location: "Ganges River", description: "See ghats from the river", duration: "1.5 hours", icon: Ship, period: "morning" },
        { time: "10:00 AM", title: "Kashi Vishwanath Temple", location: "Varanasi", description: "One of Hinduism's holiest temples", duration: "2 hours", icon: Landmark, period: "morning" },
        { time: "7:00 PM", title: "Evening Ganga Aarti", location: "Dashashwamedh Ghat", description: "Spectacular evening ceremony", duration: "2 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Sarnath Day Trip", location: "Sarnath", description: "Where Buddha gave first sermon", duration: "5 hours", icon: MapPin, period: "morning" },
        { time: "3:00 PM", title: "Walk Through Old City", location: "Varanasi", description: "Narrow lanes and ancient buildings", duration: "3 hours", icon: Camera, period: "afternoon" },
        { time: "7:00 PM", title: "Vegetarian Banaras Food", location: "Varanasi", description: "Local specialties and sweets", duration: "2 hours", icon: Utensils, period: "evening" }
      ]
    },

    // Central India
    khajuraho: {
      day1: [
        { time: "8:00 AM", title: "Western Group Temples", location: "Khajuraho", description: "UNESCO site with intricate sculptures", duration: "4 hours", icon: Sunrise, period: "morning" },
        { time: "1:00 PM", title: "Local Cuisine Lunch", location: "Khajuraho", description: "Traditional Bundelkhandi food", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Eastern Group Temples", location: "Khajuraho", description: "Jain temples with different architecture", duration: "2 hours", icon: Landmark, period: "afternoon" },
        { time: "7:00 PM", title: "Sound and Light Show", location: "Western Group Temples", description: "Historical presentation", duration: "1.5 hours", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Panna National Park", location: "Panna", description: "Tiger reserve and wildlife", duration: "6 hours", icon: Trees, period: "morning" },
        { time: "5:00 PM", title: "Local Craft Shopping", location: "Khajuraho", description: "Stone carving replicas and handicrafts", duration: "2 hours", icon: ShoppingBag, period: "evening" },
        { time: "8:00 PM", title: "Cultural Dance Show", location: "Cultural Centre", description: "Traditional dance performances", duration: "1.5 hours", icon: Music, period: "evening" }
      ]
    },
    bhopal: {
      day1: [
        { time: "8:00 AM", title: "Upper Lake Boat Ride", location: "Bhopal", description: "Morning on Bhopal's largest lake", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "11:00 AM", title: "Taj-ul-Masajid", location: "Bhopal", description: "One of Asia's largest mosques", duration: "1.5 hours", icon: Landmark, period: "morning" },
        { time: "2:00 PM", title: "State Museum", location: "Bhopal", description: "Archaeological and natural history", duration: "2 hours", icon: Palette, period: "afternoon" },
        { time: "5:00 PM", title: "Van Vihar Safari", location: "Van Vihar", description: "Wildlife park in city center", duration: "2 hours", icon: Trees, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Bhimbetka Rock Shelters", location: "Bhimbetka", description: "UNESCO prehistoric rock art", duration: "5 hours", icon: Camera, period: "morning" },
        { time: "3:00 PM", title: "Shopping for Zardozi", location: "Bhopal", description: "Traditional metal embroidery", duration: "2 hours", icon: ShoppingBag, period: "afternoon" },
        { time: "6:00 PM", title: "Lower Lake Sunset", location: "Lower Lake", description: "Evening views and walk", duration: "2 hours", icon: Sunset, period: "evening" }
      ]
    },

    // Northeast India
    guwahati: {
      day1: [
        { time: "5:00 AM", title: "Kamakhya Temple Sunrise", location: "Nilachal Hill", description: "Ancient Shakti temple", duration: "3 hours", icon: Sunrise, period: "morning" },
        { time: "9:00 AM", title: "Assam State Museum", location: "Guwahati", description: "Cultural and historical artifacts", duration: "2 hours", icon: Palette, period: "morning" },
        { time: "12:00 PM", title: "Assamese Thali Lunch", location: "Guwahati", description: "Traditional Assamese meal", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Umananda Temple", location: "Peacock Island", description: "Temple on river island", duration: "2 hours", icon: Landmark, period: "afternoon" }
      ],
      day2: [
        { time: "8:00 AM", title: "Pobitora Wildlife Sanctuary", location: "Pobitora", description: "One-horned rhinoceros viewing", duration: "6 hours", icon: Trees, period: "morning" },
        { time: "4:00 PM", title: "Brahmaputra River Cruise", location: "Guwahati", description: "Evening cruise on the river", duration: "2 hours", icon: Ship, period: "evening" },
        { time: "7:00 PM", title: "Assamese Silk Shopping", location: "Guwahati", description: "Famous Muga and Pat silk", duration: "2 hours", icon: ShoppingBag, period: "evening" }
      ]
    },
    mysore: {
      day1: [
        { time: "8:00 AM", title: "Mysore Palace", location: "Mysore", description: "Magnificent royal palace", duration: "3 hours", icon: Castle, period: "morning" },
        { time: "12:00 PM", title: "Mysore Pak Tasting", location: "Mysore", description: "Sample the famous sweet", duration: "1 hour", icon: Utensils, period: "afternoon" },
        { time: "2:00 PM", title: "Chamundi Hill", location: "Mysore", description: "Hilltop temple with city views", duration: "3 hours", icon: Landmark, period: "afternoon" },
        { time: "7:00 PM", title: "Palace Illumination", location: "Mysore Palace", description: "See palace lit with thousands of lights", duration: "1 hour", icon: Sunset, period: "evening" }
      ],
      day2: [
        { time: "9:00 AM", title: "Brindavan Gardens", location: "Krishnarajasagara", description: "Terraced gardens with musical fountain", duration: "3 hours", icon: Trees, period: "morning" },
        { time: "1:00 PM", title: "Sandalwood Factory", location: "Mysore", description: "See sandalwood product making", duration: "2 hours", icon: Camera, period: "afternoon" },
        { time: "4:00 PM", title: "Silk Shopping", location: "Devaraja Market", description: "Famous Mysore silk saris", duration: "3 hours", icon: ShoppingBag, period: "evening" },
        { time: "8:00 PM", title: "Cultural Performance", location: "Mysore Palace", description: "Traditional dance and music", duration: "1.5 hours", icon: Music, period: "evening" }
      ]
    },
    pondicherry: {
      day1: [
        { time: "6:00 AM", title: "Beach Sunrise", location: "Promenade Beach", description: "Morning walk along French Quarter", duration: "2 hours", icon: Sunrise, period: "morning" },
        { time: "9:00 AM", title: "French Quarter Walk", location: "White Town", description: "Colonial architecture and cafes", duration: "3 hours", icon: Camera, period: "morning" },
        { time: "1:00 PM", title: "French-Indian Lunch", location: "White Town", description: "Fusion cuisine experience", duration: "1.5 hours", icon: Utensils, period: "afternoon" },
        { time: "4:00 PM", title: "Aurobindo Ashram", location: "Pondicherry", description: "Spiritual community visit", duration: "2 hours", icon: Landmark, period: "afternoon" }
      ],
      day2: [
        { time: "8:00 AM", title: "Auroville Day Trip", location: "Auroville", description: "Visit the international township", duration: "6 hours", icon: MapPin, period: "morning" },
        { time: "4:00 PM", title: "Shopping for French Items", location: "Mission Street", description: "French-inspired products", duration: "2 hours", icon: ShoppingBag, period: "evening" },
        { time: "7:00 PM", title: "Seaside Dinner", location: "Beach Road", description: "Dinner with ocean views", duration: "2 hours", icon: Sunset, period: "evening" }
      ]
    }
  };

  return itineraries[cityId] || itineraries.delhi;
};

export const ItineraryPlanner = ({ city }: { city: City }) => {
  const itinerary = getItinerary(city.id);
  const days = Object.keys(itinerary);

  const getPeriodIcon = (period: string) => {
    switch (period) {
      case "morning": return Sunrise;
      case "afternoon": return Sun;
      case "evening": return Sunset;
      default: return Clock;
    }
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="secondary" className="text-sm px-4 py-1">
            {city.name} Itinerary
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Perfect {days.length}-Day Itinerary for {city.name}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Carefully curated day-by-day plans to make the most of your {city.name} experience
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {days.length} Days
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Utensils className="h-3 w-3" />
              Local Cuisine
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Camera className="h-3 w-3" />
              Photo Spots
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <ShoppingBag className="h-3 w-3" />
              Shopping
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="day1" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto mb-8" style={{ gridTemplateColumns: `repeat(${days.length}, 1fr)` }}>
            {days.map((day, index) => (
              <TabsTrigger key={day} value={day} className="text-base">
                Day {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((day) => (
            <TabsContent key={day} value={day} className="space-y-6">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-card-foreground mb-2">Day {day.replace('day', '')} Highlights</h3>
                <div className="flex flex-wrap gap-3">
                  {itinerary[day].map((item, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {item.title.split(' ').slice(0, 3).join(' ')}
                    </Badge>
                  ))}
                </div>
              </div>
              
              {itinerary[day].map((item, index) => {
                const ItemIcon = item.icon;
                const PeriodIcon = getPeriodIcon(item.period);
                return (
                  <Card 
                    key={index} 
                    className="p-6 hover:shadow-lg transition-all border-border bg-card group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex flex-col items-center md:items-start gap-2 md:w-32 flex-shrink-0">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="font-semibold text-card-foreground">{item.time}</span>
                        </div>
                        <Badge variant="outline" className="border-primary/30 text-primary group-hover:bg-primary/10 transition-colors">
                          {item.duration}
                        </Badge>
                        <div className="hidden md:flex items-center gap-1 text-xs text-muted-foreground mt-2">
                          <PeriodIcon className="h-3 w-3" />
                          <span className="capitalize">{item.period}</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <ItemIcon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-card-foreground mb-1 group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                              <MapPin className="h-3 w-3" />
                              <span>{item.location}</span>
                            </div>
                            <p className="text-muted-foreground">{item.description}</p>
                          </div>
                          <div className="hidden md:block">
                            <PeriodIcon className="h-8 w-8 text-muted-foreground/30" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </TabsContent>
          ))}
        </Tabs>

        <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-full bg-primary/10">
              <Camera className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground mb-2">Travel Tips for {city.name}</h4>
              <p className="text-sm text-muted-foreground mb-3">
                • Best lighting for photography is during golden hours (sunrise and sunset)<br/>
                • Carry extra batteries and memory cards<br/>
                • Respect local customs when photographing people and religious sites<br/>
                • Stay hydrated and wear comfortable walking shoes<br/>
                • Try local transportation for authentic experience
              </p>
            </div>
          </div>
        </Card>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-2">
              {days.length}
            </div>
            <p className="text-sm text-muted-foreground">Recommended Days</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-2">
              {Object.values(itinerary).flat().length}
            </div>
            <p className="text-sm text-muted-foreground">Total Activities</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-2">
              {city.avgBudget}
            </div>
            <p className="text-sm text-muted-foreground">Average Daily Budget</p>
          </Card>
        </div>
      </div>
    </section>
  );
};