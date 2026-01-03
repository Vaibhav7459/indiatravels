import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Maximize2, RotateCw } from "lucide-react";
import { City } from "./CitySelector";
import { useRef } from "react";

// Simple 3D monument representations
const TajMahal = () => {
  return (
    <group>
      {/* Main dome */}
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[1.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 2, 3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Minarets */}
      {[-2, 2].map((x, i) => (
        <group key={i}>
          {[-2, 2].map((z, j) => (
            <mesh key={j} position={[x, 1.5, z]}>
              <cylinderGeometry args={[0.2, 0.2, 3, 16]} />
              <meshStandardMaterial color="#f5f5f5" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

const GatewayOfIndia = () => {
  return (
    <group>
      {/* Main arch */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[4, 4, 0.5]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>
      {/* Arch opening */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.6, 32, 1, true, 0, Math.PI]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      {/* Towers */}
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={i} position={[x, 2, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 4, 16]} />
          <meshStandardMaterial color="#c9a66b" />
        </mesh>
      ))}
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 0.5, 2]} />
        <meshStandardMaterial color="#b8956a" />
      </mesh>
    </group>
  );
};

const HawaMahal = () => {
  return (
    <group>
      {/* Main structure - 5 floors */}
      {[0, 1, 2, 3, 4].map((floor) => (
        <group key={floor} position={[0, floor * 0.8, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[3 - floor * 0.4, 0.7, 0.3]} />
            <meshStandardMaterial color="#e89b7f" />
          </mesh>
          {/* Windows */}
          {Array.from({ length: 3 + floor }).map((_, i) => (
            <mesh key={i} position={[(i - floor) * 0.6, 0, 0.2]}>
              <boxGeometry args={[0.3, 0.4, 0.1]} />
              <meshStandardMaterial color="#d4836f" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

interface MonumentViewer3DProps {
  city: City;
  onClose: () => void;
}

export const MonumentViewer3D = ({ city, onClose }: MonumentViewer3DProps) => {
  const controlsRef = useRef<any>(null);

  const getMonumentComponent = () => {
    switch (city.id) {
      case "agra":
        return <TajMahal />;
      case "mumbai":
        return <GatewayOfIndia />;
      case "jaipur":
        return <HawaMahal />;
      default:
        return <TajMahal />;
    }
  };

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-6xl h-[80vh] flex flex-col overflow-hidden border-border shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-card">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-card-foreground">{city.monument}</h2>
              <Badge variant="secondary">{city.name}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Drag to rotate • Scroll to zoom • Right-click to pan
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleReset}>
              <RotateCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Maximize2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 3D Viewer */}
        <div className="flex-1 bg-gradient-to-b from-secondary/10 to-background relative">
          <Canvas>
            <PerspectiveCamera makeDefault position={[5, 5, 8]} />
            <OrbitControls 
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={3}
              maxDistance={15}
            />
            
            {/* Lighting */}
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
            <directionalLight position={[-10, -10, -5]} intensity={0.3} />
            <pointLight position={[0, 5, 0]} intensity={0.5} />
            
            {/* Monument */}
            {getMonumentComponent()}
            
            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
              <planeGeometry args={[20, 20]} />
              <meshStandardMaterial color="#e0e0e0" />
            </mesh>
            
            {/* Info text */}
            <Text
              position={[0, -1, 0]}
              fontSize={0.3}
              color="#666666"
              anchorX="center"
              anchorY="middle"
            >
              {city.monument}
            </Text>
          </Canvas>

          {/* Info overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <Card className="p-4 bg-card/90 backdrop-blur-sm border-border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Location</p>
                  <p className="font-semibold text-card-foreground">{city.name}, {city.state}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Built</p>
                  <p className="font-semibold text-card-foreground">
                    {city.id === "agra" ? "1632-1653" : city.id === "mumbai" ? "1924" : "1799"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Architecture</p>
                  <p className="font-semibold text-card-foreground">
                    {city.id === "agra" ? "Mughal" : city.id === "mumbai" ? "Indo-Saracenic" : "Rajput"}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
};
