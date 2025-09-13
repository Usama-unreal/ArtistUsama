import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink, Play, Maximize, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
// Real portfolio images from user's actual work

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  videoSrc?: string;
  youtubeUrl?: string;
  description: string;
  tools: string[];
  year: string;
  type: "image" | "video" | "youtube";
  client?: string;
}

interface PortfolioGalleryProps {
  onItemClick?: (item: PortfolioItem) => void;
}

// Helper function to convert YouTube URLs to embed format
const getYoutubeEmbedUrl = (url: string) => {
  // Handle standard youtube.com/watch?v= URLs
  if (url.includes('watch?v=')) {
    return url.replace('watch?v=', 'embed/');
  }
  // Handle youtu.be short URLs
  if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${videoId}`;
  }
  // Return as-is if already an embed URL or unknown format
  return url;
};

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Modern Club House Exterior",
    category: "Exterior Visualization",
    image: "/clubhouse_exterior.png",
    description: "Contemporary club house exterior with modern glass facade, urban landscaping and realistic daylight rendering",
    tools: ["Unreal Engine", "3ds Max", "Lumen"],
    year: "2024",
    type: "image",
  },
  {
    id: "2", 
    title: "Residential Towers Complex",
    category: "Exterior Visualization",
    image: "/residential_towers.png",
    description: "Large-scale residential development with multiple high-rise towers, aerial perspective with coastal environment",
    tools: ["Unreal Engine", "Level Sequencer", "Path Tracing"],
    year: "2024",
    type: "image",
  },
  {
    id: "3",
    title: "Club House Animation Walkthrough",
    category: "Exterior Animation",
    image: "/clubhouse_exterior_v2.jpg",
    videoSrc: "/clubhouse_animation.mp4",
    description: "Cinematic exterior walkthrough showcasing club house architecture with dynamic camera movement",
    tools: ["Unreal Engine", "Sequencer", "Lumen"],
    year: "2024",
    type: "video",
  },
  {
    id: "4",
    title: "Interactive Kitchen Walkthrough",
    category: "Interior Animation", 
    image: "/walkthrough_01.gif",
    videoSrc: "/walkthrough_01.gif",
    description: "Immersive animated walkthrough showcasing modern kitchen design with interactive elements",
    tools: ["Unreal Engine", "3ds Max", "Blueprint"],
    year: "2024",
    type: "video",
  },
  {
    id: "5",
    title: "Exhibition Stall Design",
    category: "Commercial Visualization",
    image: "/interior_render_01.png",
    videoSrc: "/exhibition_stall.mov",
    description: "Professional exhibition stall design with modern display systems and interactive presentation areas",
    tools: ["Unreal Engine", "3ds Max", "V-Ray"],
    year: "2024",
    type: "video",
  },
  {
    id: "6",
    title: "Modern Living Room Visualization",
    category: "Interior Design",
    image: "/interior_render_02.png",
    description: "Luxurious living room with premium materials, perfect lighting setup and contemporary furniture arrangement",
    tools: ["3ds Max", "Corona Renderer", "Photoshop"],
    year: "2024",
    type: "image",
  },
  {
    id: "7",
    title: "Drawing Room Interactive Tour",
    category: "Interior Animation",
    image: "/walkthrough_03.gif",
    videoSrc: "/walkthrough_03.gif",
    description: "High-quality 4K drawing room walkthrough with detailed material work and lighting",
    tools: ["Unreal Engine", "Path Tracing", "DaVinci Resolve"],
    year: "2024",
    type: "video",
  },
  {
    id: "8",
    title: "Office Space Interior",
    category: "Interior Design",
    image: "/interior_render_03.png",
    description: "Professional office interior with modern workspace design and natural lighting",
    tools: ["3ds Max", "V-Ray", "Corona"],
    year: "2023",
    type: "image",
  },
  // Music Videos
  {
    id: "9",
    title: "Music Video Production",
    category: "Music Videos",
    image: "https://img.youtube.com/vi/tlunj_2Wojo/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=tlunj_2Wojo",
    description: "Complete music video production using Unreal Engine with custom virtual sets, lighting, and real-time rendering",
    tools: ["Unreal Engine", "Virtual Sets", "Real-time Rendering"],
    year: "2024",
    type: "youtube",
    client: "Music Artist"
  },
  {
    id: "10", 
    title: "Music Video VFX",
    category: "Music Videos",
    image: "https://img.youtube.com/vi/b9ydYS_rGfM/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=b9ydYS_rGfM",
    description: "Advanced VFX work for music video using Unreal Engine's particle systems and post-processing effects",
    tools: ["Unreal Engine", "VFX", "Particle Systems", "Post Processing"],
    year: "2024",
    type: "youtube",
    client: "Music Artist"
  },
  {
    id: "11",
    title: "Advertisement Music Video Set",
    category: "Music Videos", 
    image: "https://img.youtube.com/vi/ap9OzZvGgP0/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=ap9OzZvGgP0",
    description: "Complete virtual set design and production for advertisement music video, entirely created in Unreal Engine",
    tools: ["Unreal Engine", "Virtual Production", "Set Design"],
    year: "2024",
    type: "youtube",
    client: "Commercial Brand"
  },
  // Commercial Advertisements
  {
    id: "12",
    title: "Philips OneBlade Commercial",
    category: "Commercial Advertisements",
    image: "https://img.youtube.com/vi/F_RO_p6fvp4/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=F_RO_p6fvp4",
    description: "Professional commercial production for Philips OneBlade featuring product visualization and motion graphics",
    tools: ["Unreal Engine", "Product Visualization", "Motion Graphics"],
    year: "2024",
    type: "youtube",
    client: "Philips"
  },
  // Automotive Visualization  
  {
    id: "13",
    title: "Blue Energy Truck Visualization",
    category: "Automotive Visualization",
    image: "https://img.youtube.com/vi/p-UtHSIX_YI/hqdefault.jpg", 
    youtubeUrl: "https://www.youtube.com/watch?v=p-UtHSIX_YI",
    description: "Freelance automotive visualization project for Blue Energy Truck featuring detailed vehicle modeling and animation",
    tools: ["Unreal Engine", "Automotive Modeling", "Real-time Rendering"],
    year: "2024",
    type: "youtube",
    client: "Blue Energy"
  },
  {
    id: "14",
    title: "Tata Nexon Campaign",
    category: "Automotive Visualization",
    image: "https://img.youtube.com/vi/d444IQ9IEE8/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=d444IQ9IEE8", 
    description: "Team collaboration project for Tata Nexon marketing campaign with cinematic vehicle presentation",
    tools: ["Unreal Engine", "Team Collaboration", "Cinematic Rendering"],
    year: "2024",
    type: "youtube", 
    client: "Tata Motors"
  },
  {
    id: "15",
    title: "Tata Automotive Project",
    category: "Automotive Visualization",
    image: "https://img.youtube.com/vi/9S5wU61YEvs/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=9S5wU61YEvs",
    description: "Freelance automotive visualization project for Tata Motors showcasing vehicle design and performance",
    tools: ["Unreal Engine", "Vehicle Design", "Performance Visualization"], 
    year: "2024",
    type: "youtube",
    client: "Tata Motors"
  },
  // Film Exports
  {
    id: "16",
    title: "Full Film Export",
    category: "Film Exports",
    image: "https://img.youtube.com/vi/Fnc6f0Fx-Ts/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Fnc6f0Fx-Ts",
    description: "Complete film production exported directly from Unreal Engine, showcasing team collaboration and full pipeline workflow",
    tools: ["Unreal Engine", "Film Export", "Team Collaboration", "Full Pipeline"],
    year: "2024", 
    type: "youtube",
    client: "Film Production"
  },
  // Additional Interior Project
  {
    id: "17",
    title: "Interior Design Walkthrough", 
    category: "Interior Animation",
    image: "https://img.youtube.com/vi/peBpptyGZmI/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=peBpptyGZmI",
    description: "High-quality interior design walkthrough showcasing residential space with detailed material work and lighting",
    tools: ["Unreal Engine", "Interior Design", "Walkthrough Animation"],
    year: "2024",
    type: "youtube"
  },
  // Hollywood Film Credit
  {
    id: "18",
    title: "Here (2024) - Hollywood Film",
    category: "Film Exports",
    image: "https://img.youtube.com/vi/Yxzbjl5WZ5E/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Yxzbjl5WZ5E",
    description: "Visual Effects work on major Hollywood film 'Here' directed by Robert Zemeckis, starring Tom Hanks and Robin Wright. Contributed to VFX pipeline using Unreal Engine for this generational drama",
    tools: ["Unreal Engine", "Visual Effects", "Film Pipeline", "Hollywood Production"],
    year: "2024",
    type: "youtube",
    client: "Sony Pictures / Miramax"
  },
];

const categories = ["All", "Exterior Visualization", "Interior Design", "Exterior Animation", "Interior Animation", "Commercial Visualization", "Music Videos", "Commercial Advertisements", "Automotive Visualization", "Film Exports"];

export default function PortfolioGallery({ onItemClick }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showModal, setShowModal] = useState(false);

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

  const handleViewClick = (item: PortfolioItem) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleDetailsClick = (item: PortfolioItem) => {
    setSelectedItem(item);
    setShowModal(true);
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
            A comprehensive showcase spanning architectural visualization, music videos, commercial advertisements, automotive projects, and film exports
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
                {(item.type === "video" || item.type === "youtube") && (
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
                  <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
                    <MagneticButton 
                      size="sm" 
                      variant="secondary" 
                      intensity={20}
                      onClick={() => handleViewClick(item)}
                      data-testid={`button-view-${item.id}`}
                    >
                      <Maximize className="w-4 h-4 mr-2" />
                      View
                    </MagneticButton>
                    <MagneticButton 
                      size="sm" 
                      variant="outline" 
                      intensity={20}
                      onClick={() => handleDetailsClick(item)}
                      data-testid={`button-details-${item.id}`}
                    >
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

      {/* Media Viewer Modal */}
      <Dialog open={showModal} onOpenChange={(open) => {
        setShowModal(open);
        if (!open) setSelectedItem(null);
      }}>
        <DialogContent className="max-w-4xl w-full">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">{selectedItem.title}</DialogTitle>
              </DialogHeader>
              
              {/* Media Content */}
              <div className="space-y-6">
                {selectedItem.type === "youtube" && selectedItem.youtubeUrl ? (
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <iframe
                      src={getYoutubeEmbedUrl(selectedItem.youtubeUrl)}
                      title={selectedItem.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      data-testid={`youtube-${selectedItem.id}`}
                    />
                  </div>
                ) : selectedItem.type === "video" && selectedItem.videoSrc ? (
                  selectedItem.videoSrc.endsWith('.gif') ? (
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                      <img 
                        src={selectedItem.videoSrc}
                        alt={selectedItem.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                      <video 
                        src={selectedItem.videoSrc}
                        poster={selectedItem.image}
                        controls
                        muted
                        autoPlay
                        className="w-full h-full object-cover"
                        data-testid={`video-${selectedItem.id}`}
                      />
                    </div>
                  )
                ) : (
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <img 
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Project Details</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <Badge variant="secondary">{selectedItem.category}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Year:</span>
                        <span>{selectedItem.year}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span className="capitalize">{selectedItem.type === 'youtube' ? 'video' : selectedItem.type}</span>
                      </div>
                      {selectedItem.client && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Client:</span>
                          <span>{selectedItem.client}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Tools Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tools.map((tool) => (
                        <Badge key={tool} variant="outline">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}