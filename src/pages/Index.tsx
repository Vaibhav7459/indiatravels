import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { CitySelector, City } from "@/components/CitySelector";
import { MonumentViewer3D } from "@/components/MonumentViewer3D";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { ItineraryPlanner } from "@/components/ItineraryPlanner";

const Index = () => {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [show3DViewer, setShow3DViewer] = useState(false);
  const citySelectorRef = useRef<HTMLDivElement>(null);

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setShow3DViewer(true);
  };

  const handleExploreClick = () => {
    citySelectorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero onExploreClick={handleExploreClick} />
      
      <div ref={citySelectorRef}>
        <CitySelector onCitySelect={handleCitySelect} />
      </div>
      
      {selectedCity && (
        <>
          <ItineraryPlanner city={selectedCity} />
          <BudgetCalculator />
        </>
      )}

      {show3DViewer && selectedCity && (
        <MonumentViewer3D 
          city={selectedCity} 
          onClose={() => setShow3DViewer(false)} 
        />
      )}
    </div>
  );
};

export default Index;
