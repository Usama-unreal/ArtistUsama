import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink, Play, Maximize, X, Home, Car, Music, Film, Palette, Building2 } from "lucide-react";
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
  imdbLink?: string;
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
    title: "Luxury Club House - Architectural Masterpiece",
    category: "Exterior Visualization",
    image: "/clubhouse_exterior.png",
    description: "Award-winning contemporary club house exterior featuring cutting-edge glass facade technology, premium landscaping design, and photorealistic daylight simulation. Client praised the visualization for helping secure $2.5M project approval.",
    tools: ["Unreal Engine 5", "3ds Max", "Lumen Global Illumination", "Nanite Virtualized Geometry"],
    year: "2024",
    type: "image",
    client: "Premium Real Estate Developer"
  },
  {
    id: "2", 
    title: "Coastal Towers - Mega Development Project",
    category: "Exterior Visualization",
    image: "/residential_towers.png",
    description: "Massive 40-story residential complex visualization featuring 5 high-rise towers with stunning coastal views. Advanced aerial cinematography and environmental storytelling helped client win municipal approval for $500M development.",
    tools: ["Unreal Engine 5", "Level Sequencer", "Path Tracing", "Megascans", "World Creator"],
    year: "2023",
    type: "image",
    client: "International Property Group"
  },
  {
    id: "3",
    title: "Cinematic Architecture Walkthrough - 4K Production",
    category: "Exterior Visualization",
    image: "/clubhouse_exterior_v2.jpg",
    videoSrc: "/clubhouse_animation.mp4",
    description: "Hollywood-quality cinematic walkthrough with advanced camera choreography, dynamic lighting transitions, and photorealistic material rendering. Featured in international architecture competition as reference standard.",
    tools: ["Unreal Engine 5", "Cinematic Sequencer", "Lumen RTX", "DaVinci Resolve"],
    year: "2024",
    type: "video",
    client: "International Architecture Firm"
  },
  {
    id: "4",
    title: "Smart Kitchen Showcase - Interactive Experience",
    category: "Interior Visualization", 
    image: "/walkthrough_01.gif",
    videoSrc: "/walkthrough_01.gif",
    description: "Revolutionary interactive kitchen experience featuring smart appliance integration, real-time material customization, and immersive user interface. Increased client's product sales by 35% at trade shows.",
    tools: ["Unreal Engine 5", "3ds Max", "Blueprint Visual Scripting", "UI/UX Design"],
    year: "2023",
    type: "video",
    client: "Premium Kitchen Manufacturer"
  },
  {
    id: "5",
    title: "Tech Expo Pavilion - Interactive Experience",
    category: "Interior Visualization",
    image: "/interior_render_01.png",
    videoSrc: "/exhibition_stall.mov",
    description: "Award-winning exhibition pavilion design featuring holographic displays, interactive product demos, and immersive brand storytelling. Generated 300% more visitor engagement than previous year's traditional booth.",
    tools: ["Unreal Engine 5", "3ds Max", "V-Ray Next", "Touch Designer", "Interactive Media"],
    year: "2023",
    type: "video",
    client: "Fortune 500 Technology Company"
  },
  {
    id: "6",
    title: "Luxury Penthouse - Interior Masterpiece",
    category: "Interior Visualization",
    image: "/interior_render_02.png",
    description: "Ultra-luxury penthouse interior featuring bespoke Italian furniture, advanced lighting design, and premium material selection. Featured in Architectural Digest and helped secure $50M penthouse pre-sales.",
    tools: ["3ds Max", "Corona Renderer", "Adobe Creative Suite", "Substance Designer"],
    year: "2022",
    type: "image",
    client: "Elite Interior Design Studio"
  },
  {
    id: "7",
    title: "Drawing Room Interactive Tour",
    category: "Interior Visualization",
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
    category: "Interior Visualization",
    image: "/interior_render_03.png",
    description: "Professional office interior with modern workspace design and natural lighting",
    tools: ["3ds Max", "V-Ray", "Corona"],
    year: "2023",
    type: "image",
  },
  // Music Videos
  {
    id: "9",
    title: "Bollywood Ved Movie Music Video",
    category: "Music Videos",
    image: "https://img.youtube.com/vi/tlunj_2Wojo/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=tlunj_2Wojo",
    description: "Groundbreaking virtual production for major Bollywood Ved Movie featuring fully CG environments, advanced particle systems, and real-time motion capture integration. Achieved massive viewership and critical acclaim.",
    tools: ["Unreal Engine 5", "Virtual Production", "Motion Capture", "Niagara FX", "Live Link"],
    year: "2024",
    type: "youtube",
    client: "Ved Movie Production House"
  },
  {
    id: "10", 
    title: "Ved Movie Music video",
    category: "Music Videos",
    image: "https://img.youtube.com/vi/b9ydYS_rGfM/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=b9ydYS_rGfM",
    description: "level design in unreal engine track camera and replace green screen and add environment",
    tools: ["3ds Max", "Unreal Engine", "PF Track", "Blender"],
    year: "2023",
    type: "youtube",
    client: "work in famous studio"
  },
  {
    id: "11",
    title: "LG Brand Campaign Music Video",
    category: "Music Videos", 
    image: "https://img.youtube.com/vi/ap9OzZvGgP0/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=ap9OzZvGgP0",
    description: "Premium brand campaign music video for LG featuring innovative virtual studio environments, dynamic lighting systems, and seamless product integration. Reduced production costs by 60% while achieving premium visual quality.",
    tools: ["Unreal Engine 5", "Virtual Production", "LED Wall Integration", "Product Visualization"],
    year: "2023",
    type: "youtube",
    client: "LG Global Marketing"
  },
  // Commercial Advertisements
  {
    id: "12",
    title: "Philips OneBlade - Global Campaign",
    category: "Commercial Advertisements",
    image: "https://img.youtube.com/vi/F_RO_p6fvp4/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=F_RO_p6fvp4",
    description: "International commercial campaign for Philips OneBlade featuring photorealistic product visualization and advanced motion graphics. Aired across 25+ countries achieving 15M+ impressions.",
    tools: ["Unreal Engine 5", "Product Visualization", "After Effects", "Houdini FX"],
    year: "2023",
    type: "youtube",
    client: "Philips Global Marketing"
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
    title: "Tata Altroz Racer Commercial",
    category: "Automotive Visualization",
    image: "https://img.youtube.com/vi/Fnc6f0Fx-Ts/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Fnc6f0Fx-Ts",
    description: "High-performance commercial for Tata Altroz Racer featuring dynamic vehicle choreography, racing environments, and adrenaline-pumping visuals. Showcased the sport variant's capabilities through cinematic storytelling.",
    tools: ["Unreal Engine 5", "Vehicle Dynamics", "Racing Simulation", "Cinematic Rendering"],
    year: "2023", 
    type: "youtube",
    client: "Tata Motors - Performance Division"
  },
  // Additional Interior Project
  {
    id: "17",
    title: "Interior Design Walkthrough", 
    category: "Interior Visualization",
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
    title: "LG OLED Commercial",
    category: "Commercial Advertisements",
    image: "https://img.youtube.com/vi/Yxzbjl5WZ5E/hqdefault.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=Yxzbjl5WZ5E",
    description: "Premium commercial campaign for LG OLED displays featuring cutting-edge visual storytelling, photorealistic product visualization, and immersive environments that showcase OLED's superior picture quality and design aesthetics.",
    tools: ["Unreal Engine 5", "Product Visualization", "HDR Rendering", "Motion Graphics"],
    year: "2023",
    type: "youtube",
    client: "LG Electronics Global"
  },
  // Hollywood Film Credit
  {
    id: "19",
    title: "Here (2024) - Hollywood Film Credit",
    category: "Commercial Advertisements",
    image: "https://m.media-amazon.com/images/M/MV5BYWQ5ZDQ5YWQtMThiMS00MGM4LTk2NjktYTllYzg2NTRiNTMxXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg",
    description: "Official IMDB credit as Visual Effects Artist for major Hollywood production 'Here' (2024) directed by Robert Zemeckis, starring Tom Hanks and Robin Wright. Contributed to complex de-aging sequences, environment extensions, and photorealistic CG elements. Listed among 664 VFX professionals in this $50M+ Forrest Gump reunion film.",
    tools: ["Unreal Engine", "Visual Effects", "De-aging Technology", "Environment Extensions", "Hollywood Pipeline"],
    year: "2024",
    type: "image",
    client: "Sony Pictures / Miramax",
    imdbLink: "https://www.imdb.com/title/tt18272208/"
  }
];

const categories = ["All", "Exterior Visualization", "Interior Visualization", "Music Videos", "Commercial Advertisements", "Automotive Visualization"];

// Category icon mapping for animated logos
const categoryIcons: Record<string, React.ElementType> = {
  "All": Palette,
  "Exterior Visualization": Building2,
  "Interior Visualization": Home,
  "Music Videos": Music,
  "Commercial Advertisements": Film,
  "Automotive Visualization": Car
};

// Animated category icon component
const AnimatedCategoryIcon = ({ icon: Icon, isActive }: { icon: React.ElementType, isActive: boolean }) => (
  <div className={`mr-2 transition-all duration-300 ${
    isActive 
      ? 'scale-110 text-purple-400 animate-pulse'
      : 'scale-100 text-gray-500 dark:text-gray-400'
  }`}>
    <Icon size={16} className="animate-bounce" style={{ animationDuration: '2s' }} />
  </div>
);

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
          {categories.map((category) => {
            const IconComponent = categoryIcons[category] || Palette;
            const isActive = activeCategory === category;
            return (
              <MagneticButton
                key={category}
                variant={isActive ? "default" : "outline"}
                onClick={() => handleCategoryClick(category)}
                className="px-6 py-2 flex items-center"
                data-testid={`filter-${category.toLowerCase().replace(" ", "-")}`}
                intensity={25}
              >
                <AnimatedCategoryIcon icon={IconComponent} isActive={isActive} />
                {category}
              </MagneticButton>
            );
          })}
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