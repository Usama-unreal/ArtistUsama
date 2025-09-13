import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Play, Maximize } from "lucide-react";
import MagneticButton from "./MagneticButton";
// Real portfolio images from user's actual work

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tools: string[];
  year: string;
  type: "image" | "video";
}

interface PortfolioGalleryProps {
  onItemClick?: (item: PortfolioItem) => void;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Modern Living Room Visualization",
    category: "Interior Design",
    image: "/interior_render_01.png",
    description: "Luxurious living room with premium materials, perfect lighting setup and contemporary furniture arrangement",
    tools: ["3ds Max", "V-Ray", "Corona Renderer"],
    year: "2024",
    type: "image",
  },
  {
    id: "2", 
    title: "Interactive Kitchen Walkthrough",
    category: "Walkthrough Animation",
    image: "/walkthrough_01.gif",
    description: "Immersive animated walkthrough showcasing modern kitchen design with interactive elements",
    tools: ["Unreal Engine", "3ds Max", "Blueprint"],
    year: "2024",
    type: "video",
  },
  {
    id: "3",
    title: "Bedroom Interior Design",
    category: "Interior Design",
    image: "/interior_render_02.png",
    description: "Elegant bedroom visualization with ambient lighting and cozy atmosphere",
    tools: ["3ds Max", "Corona Renderer", "Photoshop"],
    year: "2024",
    type: "image",
  },
  {
    id: "4",
    title: "Living Room Animation",
    category: "Walkthrough Animation", 
    image: "/walkthrough_02.gif",
    description: "Dynamic living room walkthrough with realistic lighting and material representation",
    tools: ["Unreal Engine", "Lumen", "Blueprint"],
    year: "2024",
    type: "video",
  },
  {
    id: "5",
    title: "Office Space Visualization",
    category: "Interior Design",
    image: "/interior_render_03.png",
    description: "Professional office interior with modern workspace design and natural lighting",
    tools: ["3ds Max", "V-Ray", "Corona"],
    year: "2023",
    type: "image",
  },
  {
    id: "6",
    title: "Drawing Room Interactive Tour",
    category: "Walkthrough Animation",
    image: "/walkthrough_03.gif",
    description: "High-quality 4K drawing room walkthrough with detailed material work and lighting",
    tools: ["Unreal Engine", "Path Tracing", "DaVinci Resolve"],
    year: "2024",
    type: "video",
  },
];

const categories = ["All", "Interior Design", "Walkthrough Animation", "Architectural Visualization"];

export default function PortfolioGallery({ onItemClick }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleCategoryClick = (category: string) => {
    console.log(`Switching to category: ${category}`);
    setActiveCategory(category);
  };

  const handleItemClick = (item: PortfolioItem) => {
    console.log(`Clicked portfolio item: ${item.title}`);
    onItemClick?.(item);
  };

  return (
    <section className="py-24 px-4" data-testid="portfolio-section">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Featured Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated selection of my latest projects spanning architecture, VFX, and motion graphics
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <MagneticButton
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => handleCategoryClick(category)}
              className="px-6 py-2"
              data-testid={`filter-${category.toLowerCase().replace(" ", "-")}`}
              intensity={25}
            >
              {category}
            </MagneticButton>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg bg-card border cursor-image transition-all duration-500 hover:scale-[1.02] hover-elevate hover:shadow-2xl hover:shadow-primary/20"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleItemClick(item)}
              data-testid={`portfolio-item-${item.id}`}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-opacity duration-300 ${
                  hoveredItem === item.id ? "opacity-100" : "opacity-0"
                }`} />

                {/* Play Icon for Videos */}
                {item.type === "video" && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-primary/20 backdrop-blur-sm rounded-full p-2">
                      <Play className="w-4 h-4 text-primary fill-current" />
                    </div>
                  </div>
                )}

                {/* Hover Actions */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  hoveredItem === item.id ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}>
                  <div className="flex gap-3">
                    <MagneticButton size="sm" variant="secondary" intensity={20}>
                      <Maximize className="w-4 h-4 mr-2" />
                      View
                    </MagneticButton>
                    <MagneticButton size="sm" variant="outline" intensity={20}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Details
                    </MagneticButton>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.year}</p>
                  </div>
                  <Badge variant="secondary">{item.category}</Badge>
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <MagneticButton variant="outline" size="lg" data-testid="button-view-more" intensity={45}>
            View Complete Portfolio
            <ExternalLink className="w-4 h-4 ml-2" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}