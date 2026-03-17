import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Text } from "@react-three/drei";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Maximize2, RotateCw, ExternalLink } from "lucide-react";
import { City } from "./CitySelector";
import { useRef, useState, useEffect } from "react";

// Simple 3D monument representations (fallback for cities without Sketchfab)
const SimpleTajMahal = () => {
  return (
    <group>
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[1.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 2, 3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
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

const SimpleGatewayOfIndia = () => {
  return (
    <group>
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[4, 4, 0.5]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.6, 32, 1, true, 0, Math.PI]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={i} position={[x, 2, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 4, 16]} />
          <meshStandardMaterial color="#c9a66b" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 0.5, 2]} />
        <meshStandardMaterial color="#b8956a" />
      </mesh>
    </group>
  );
};

const SimpleHawaMahal = () => {
  return (
    <group>
      {[0, 1, 2, 3, 4].map((floor) => (
        <group key={floor} position={[0, floor * 0.8, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[3 - floor * 0.4, 0.7, 0.3]} />
            <meshStandardMaterial color="#e89b7f" />
          </mesh>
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

// Define all available Sketchfab models with their embed URLs
const SKETCHFAB_MODELS = {
  "agra": {
    id: "taj-mahal",
    embedUrl: "https://sketchfab.com/models/7b43e635cbfb47719d5a124302b78579/embed",
    modelUrl: "https://sketchfab.com/3d-models/taj-mahal-7b43e635cbfb47719d5a124302b78579",
    author: "uday",
    authorUrl: "https://sketchfab.com/udayjeet",
    title: "Taj Mahal",
    description: "Detailed 3D model of the iconic Taj Mahal"
  },
  "delhi": {
    id: "red-fort",
    embedUrl: "https://sketchfab.com/models/2ad9ae0a1b524a37a2c3ab245b0e5423/embed",
    modelUrl: "https://sketchfab.com/3d-models/red-fort-model-2ad9ae0a1b524a37a2c3ab245b0e5423",
    author: "vfx_review",
    authorUrl: "https://sketchfab.com/theankitempire",
    title: "Red Fort Model",
    description: "3D model of the historic Red Fort in Delhi"
  },
  "jaisalmer": {
    id: "jaisalmer-fort",
    embedUrl: "https://sketchfab.com/models/6561fb4f292741d29c972aa7f69be30f/embed",
    modelUrl: "https://sketchfab.com/3d-models/jaisalmer-fort-replica-6561fb4f292741d29c972aa7f69be30f",
    author: "raobott",
    authorUrl: "https://sketchfab.com/raobott",
    title: "Jaisalmer Fort Replica",
    description: "Replica of Jaisalmer Fort, also known as Sonar Quila (Golden Fort), a UNESCO World Heritage Site in Rajasthan"
  },
    "amritsar": {
    id: "golden-temple",
    embedUrl: "https://sketchfab.com/models/f1d25df7f2f841209ae81468241a15d4/embed",
    modelUrl: "https://sketchfab.com/3d-models/golden-temple-amritsar-f1d25df7f2f841209ae81468241a15d4",
    author: "sanjaysinghfazilka",
    authorUrl: "https://sketchfab.com/sanjaysinghfazilka",
    title: "Golden Temple Amritsar",
    description: "3D model of Sri Harmandir Sahib (Golden Temple), the holiest Gurdwara and most important pilgrimage site of Sikhism"
  },
  // ... existing Indian models ...
  
  "udaipur": {
    id: "city-palace-udaipur",
    embedUrl: "https://sketchfab.com/models/5eb98df6ad204542af3054071e3c4883/embed",
    modelUrl: "https://sketchfab.com/3d-models/palace-of-fine-arts-photogrammetry-aerial-5eb98df6ad204542af3054071e3c4883",
    author: "Miguel Bandera",
    authorUrl: "https://sketchfab.com/miguelbandera",
    title: "Palace of Fine Arts photogrammetry (aerial)",
    description: "Photogrammetry model of the Palace of Fine Arts in San Francisco, California, USA"
  },
    "manali": {
    id: "hadimba-temple",
    embedUrl: "https://sketchfab.com/models/5ad2c436655e41ee923d358de0fafeeb/embed",
    modelUrl: "https://sketchfab.com/3d-models/hadimba-temple-5ad2c436655e41ee923d358de0fafeeb",
    author: "patrix",
    authorUrl: "https://sketchfab.com/patrix",
    title: "Hadimba Temple",
    description: "A detailed 3D model of a Thunderclap Temple with intricate architecture"
  },
    "varanasi": {
    id: "kashi-vishwanath-temple",
    embedUrl: "https://sketchfab.com/models/9066339c9b904f1ca091e9ff2357a5e5/embed",
    modelUrl: "https://sketchfab.com/3d-models/kashi-vishwanath-temple-9066339c9b904f1ca091e9ff2357a5e5",
    author: "NeowLite",
    authorUrl: "https://sketchfab.com/NeowLite",
    title: "Kashi Vishwanath Temple",
    description: "Detailed 3D model of the sacred Kashi Vishwanath Temple in Varanasi, one of the most famous Hindu temples dedicated to Lord Shiva"
  },
    "mumbai": {
    id: "gateway-of-india",
    embedUrl: "https://sketchfab.com/models/38a652e9f3bf49039026ef65ef61ac92/embed",
    modelUrl: "https://sketchfab.com/3d-models/gateway-of-india-mumbai-38a652e9f3bf49039026ef65ef61ac92",
    author: "CyArk",
    authorUrl: "https://sketchfab.com/CyArk",
    title: "Gateway Of India - Mumbai",
    description: "Historical monument built to commemorate the landing of King-Emperor George V and Queen-Empress Mary at Apollo Bunder, Mumbai in 1911"
  },
    "goa": {
    id: "basilica-of-bom-jesus",
    embedUrl: "https://sketchfab.com/models/a0757f72fafc4cfea7be1d742ab4d445/embed",
    modelUrl: "https://sketchfab.com/3d-models/basilica-of-bom-jesus-a0757f72fafc4cfea7be1d742ab4d445",
    author: "urmilakshirsagar1945",
    authorUrl: "https://sketchfab.com/urmilakshirsagar1945",
    title: "Basilica of Bom Jesus",
    description: "UNESCO World Heritage Site and historic Roman Catholic basilica in Goa, India. Contains the mortal remains of St. Francis Xavier."
  },

  "munnar": {
    id: "mattupetty -dam",
    embedUrl: "https://sketchfab.com/models/9e9b4bd1ed4546cd89994da53813336e/embed",
    modelUrl: "https://sketchfab.com/3d-models/monticello-dam-9e9b4bd1ed4546cd89994da53813336e",
    author: "Mr. Trevor",
    authorUrl: "https://sketchfab.com/tjmartin97",
    title: "mattupetty  Dam",
    description: "A detailed 3D model of Monticello Dam featuring the famous Morning Glory Spillway (also known as the 'Glory Hole') in California, USA"
  },

  "ahmedabad": {
    id: "sabarmati-ashram",
    embedUrl: "https://sketchfab.com/models/3d651051c68842d593ac1ea28084bdc1/embed",
    modelUrl: "https://sketchfab.com/3d-models/gandhi-salt-march-3d651051c68842d593ac1ea28084bdc1",
    author: "Dmytro Dokunov",
    authorUrl: "https://sketchfab.com/dokunod",
    title: "sabarmati ashram",
    description: "3D scan of the 'Gayarh Murti' sculpture depicting the Dandi March. This massive black sculpture is located outside the President's House in New Delhi and honors the millions who participated in India's freedom struggle."

  },

   "kolkata": {
    id: "victoria-memorial-kolkata",
    embedUrl: "https://sketchfab.com/models/1b3ec6a1a07949d08221f718fd1919d4/embed",
    modelUrl: "https://sketchfab.com/3d-models/victoria-memorial-kolkata-1b3ec6a1a07949d08221f718fd1919d4",
    author: "rd5471940",
    authorUrl: "https://sketchfab.com/rd5471940",
    title: "Victoria Memorial Kolkata",
    description: "Large marble building in Kolkata dedicated to Queen Victoria, built between 1906 and 1921. Now serves as a museum and tourist attraction."
  },

  "jodhpur": {
    id: "mehrangarh-fort",
    embedUrl: "https://sketchfab.com/models/c253ff6e69074525839e0b9e7ebe05a8/embed",
    modelUrl: "https://sketchfab.com/3d-models/gerezani-fort-kilwa-kisiwani-tanzania-c253ff6e69074525839e0b9e7ebe05a8",
    author: "PolarNick239",
    authorUrl: "https://sketchfab.com/PolarNick239",
    title: "mehrangarh fort",
    description: "UNESCO World Heritage Site - A historic fort located on Kilwa Kisiwani island, part of the Swahili Coast trading settlements",
    country: "Tanzania",
    unesco: true,
    category: "African Heritage"
  },
  // Add more models here as you find them
  // No Sketchfab model available, will use Three.js
  // Example format for adding more:
  // "varanasi": {
  //   id: "kashi-vishwanath",
  //   embedUrl: "https://sketchfab.com/models/.../embed",
  //   modelUrl: "https://sketchfab.com/3d-models/...",
  //   author: "author-name",
  //   authorUrl: "https://sketchfab.com/author-name",
  //   title: "Model Title",
  //   description: "Model description"
  // }
};

interface MonumentViewer3DProps {
  city: City;
  onClose: () => void;
}

export const MonumentViewer3D = ({ city, onClose }: MonumentViewer3DProps) => {
  const controlsRef = useRef<any>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeModel, setActiveModel] = useState<typeof SKETCHFAB_MODELS[keyof typeof SKETCHFAB_MODELS] | null>(
    SKETCHFAB_MODELS[city.id as keyof typeof SKETCHFAB_MODELS] || null
  );

  const getMonumentComponent = () => {
    switch (city.id) {
      case "agra":
        return <SimpleTajMahal />;
      case "mumbai":
        return <SimpleGatewayOfIndia />;
      case "jaipur":
        return <SimpleHawaMahal />;
      default:
        return <SimpleTajMahal />;
    }
  };

  const handleReset = () => {
    if (activeModel) {
      // For Sketchfab iframe, reload to reset
      const iframe = document.querySelector('iframe');
      if (iframe) {
        iframe.src = iframe.src;
      }
    } else if (controlsRef.current) {
      // For Three.js controls
      controlsRef.current.reset();
    }
  };

  const handleFullscreen = () => {
    const container = document.querySelector('.monument-viewer-container');
    if (container) {
      if (!document.fullscreenElement) {
        container.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const getEmbedUrlWithOptions = (baseUrl: string) => {
    // Add Sketchfab viewer parameters for better experience
    const params = new URLSearchParams({
      autostart: "1",
      ui_controls: "1",
      ui_infos: "1",
      ui_stop: "1",
      ui_watermark: "1",
      ui_watermark_link: "1",
      preload: "1",
      camera: "0"
    });
    return `${baseUrl}?${params.toString()}`;
  };

  const handleIframeLoad = () => {
    setLoading(false);
  };

  // Update active model when city changes
  useEffect(() => {
    const model = SKETCHFAB_MODELS[city.id as keyof typeof SKETCHFAB_MODELS] || null;
    setActiveModel(model);
    setLoading(true);
  }, [city.id]);

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className={`w-full ${isFullscreen ? 'max-w-full h-full' : 'max-w-6xl h-[80vh]'} flex flex-col overflow-hidden border-border shadow-2xl monument-viewer-container`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-card">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-card-foreground">{city.monument}</h2>
              <Badge variant="secondary">{city.name}</Badge>
              {activeModel && (
                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                  <span className="h-2 w-2 rounded-full bg-green-500 mr-1"></span>
                  Interactive 3D
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {activeModel 
                ? "Click and drag to rotate • Scroll to zoom • Right-click to pan" 
                : "Drag to rotate • Scroll to zoom • Right-click to pan"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleReset} title="Reset View">
              <RotateCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleFullscreen} title="Fullscreen">
              <Maximize2 className="h-4 w-4" />
            </Button>
            {activeModel && (
              <Button variant="outline" size="icon" asChild title="View on Sketchfab">
                <a 
                  href={activeModel.modelUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onClose} title="Close">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 3D Viewer */}
        <div className="flex-1 bg-black relative">
          {activeModel ? (
            // Sketchfab iframe for cities with models
            <div className="relative w-full h-full">
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-sm text-muted-foreground">Loading 3D Model...</p>
                  </div>
                </div>
              )}
              <iframe
                title={activeModel.title}
                frameBorder="0"
                allowFullScreen
                src={getEmbedUrlWithOptions(activeModel.embedUrl)}
                className="w-full h-full"
                onLoad={handleIframeLoad}
              />
            </div>
          ) : (
            // Three.js canvas for cities without Sketchfab models
            <Canvas shadows>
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
          )}

          {/* Model attribution for Sketchfab models */}
          {activeModel && (
            <div className="absolute top-4 left-4">
              <Card className="p-3 bg-background/80 backdrop-blur-sm border-border max-w-xs">
                <p className="text-xs text-muted-foreground">
                  Model by{" "}
                  <a 
                    href={activeModel.authorUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    {activeModel.author}
                  </a>{" "}
                  on{" "}
                  <a 
                    href="https://sketchfab.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    Sketchfab
                  </a>
                </p>
              </Card>
            </div>
          )}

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
                    {city.id === "agra" ? "1632-1653" : 
                     city.id === "mumbai" ? "1924" : 
                     city.id === "delhi" ? "1639-1648" : "1799"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Architecture</p>
                  <p className="font-semibold text-card-foreground">
                    {city.id === "agra" ? "Mughal" : 
                     city.id === "mumbai" ? "Indo-Saracenic" : 
                     city.id === "delhi" ? "Mughal" : "Rajput"}
                  </p>
                </div>
              </div>
              
              {activeModel && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    {activeModel.description || "Explore this detailed 3D model using mouse controls. Drag to rotate, scroll to zoom, and right-click to pan."}
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
};