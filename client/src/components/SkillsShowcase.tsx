import { useState, useEffect, useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Cpu, Zap, Palette, Film } from "lucide-react";

interface Skill {
  name: string;
  level: number;
  category: string;
  description: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "unreal",
    title: "Unreal Engine",
    icon: <Cpu className="w-6 h-6" />,
    skills: [
      { name: "Unreal Engine", level: 95, category: "Real-time Engine", description: "Advanced real-time rendering and interactive experiences" },
      { name: "Blueprint Visual Scripting", level: 90, category: "Unreal", description: "Visual programming for interactive systems" },
      { name: "Lumen Global Illumination", level: 88, category: "Unreal", description: "Dynamic global illumination system" },
      { name: "Path Tracing", level: 85, category: "Unreal", description: "Real-time ray tracing and photorealistic lighting" },
      { name: "Level Design", level: 90, category: "Unreal", description: "Environment design and world building" },
      { name: "Landscape & PCG", level: 85, category: "Unreal", description: "Procedural content generation and terrain" },
    ],
  },
  {
    id: "programming",
    title: "Programming & Development", 
    icon: <Zap className="w-6 h-6" />,
    skills: [
      { name: "C++", level: 85, category: "Programming", description: "Unreal Engine optimization and custom development" },
      { name: "Python", level: 80, category: "Programming", description: "Automation, scripting and pipeline development" },
      { name: "SQL Database", level: 75, category: "Database", description: "Data management and backend integration" },
      { name: "VR Development", level: 90, category: "Immersive Tech", description: "Virtual reality experiences and interactions" },
    ],
  },
  {
    id: "3d-tools",
    title: "3D & Visualization",
    icon: <Palette className="w-6 h-6" />,
    skills: [
      { name: "3ds Max", level: 88, category: "3D Software", description: "Professional modeling and animation" },
      { name: "Corona Renderer", level: 90, category: "Renderer", description: "Photorealistic architectural visualization" },
      { name: "V-Ray", level: 85, category: "Renderer", description: "Advanced lighting and material workflows" },
      { name: "Houdini", level: 65, category: "3D Software", description: "Procedural modeling and VFX (basic level)" },
    ],
  },
  {
    id: "post-production",
    title: "Post-Production",
    icon: <Film className="w-6 h-6" />,
    skills: [
      { name: "DaVinci Resolve", level: 75, category: "Color & Editing", description: "Color grading and video editing" },
      { name: "Nuke", level: 70, category: "Compositing", description: "Node-based compositing workflows" },
      { name: "Walkthrough Creation", level: 95, category: "Visualization", description: "Exterior and interior architectural walkthroughs" },
      { name: "Interactive Experiences", level: 92, category: "Immersive", description: "User-driven interactive presentations" },
    ],
  },
];

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("unreal");
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  const activeSkills = skillCategories.find(cat => cat.id === activeCategory)?.skills || [];

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
          // Animate skills with stagger delay
          activeSkills.forEach((skill, index) => {
            setTimeout(() => {
              setAnimatedSkills(prev => new Set(Array.from(prev).concat(skill.name)));
            }, index * 200);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [activeSkills, isInView]);

  // Reset animations when category changes
  useEffect(() => {
    setAnimatedSkills(new Set());
    setIsInView(false);
    
    if (sectionRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            activeSkills.forEach((skill, index) => {
              setTimeout(() => {
                setAnimatedSkills(prev => new Set(Array.from(prev).concat(skill.name)));
              }, index * 200);
            });
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(sectionRef.current);
      return () => observer.disconnect();
    }
  }, [activeCategory]);

  const handleCategoryClick = (categoryId: string) => {
    console.log(`Switching to skills category: ${categoryId}`);
    setActiveCategory(categoryId);
  };

  return (
    <section className="py-24 px-4 bg-muted/20" data-testid="skills-section">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mastery across the complete 3D and VFX pipeline, from concept to final delivery
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-2">
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg text-left transition-all duration-200 hover-elevate ${
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card hover:bg-accent"
                  }`}
                  data-testid={`skill-category-${category.id}`}
                >
                  {category.icon}
                  <span className="font-medium">{category.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Skills Content */}
          <div className="lg:col-span-3" ref={sectionRef}>
            <div className="bg-card border rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                {skillCategories.find(cat => cat.id === activeCategory)?.icon}
                {skillCategories.find(cat => cat.id === activeCategory)?.title}
              </h3>

              <div className="space-y-6">
                {activeSkills.map((skill, index) => {
                  const isAnimated = animatedSkills.has(skill.name);
                  return (
                    <div
                      key={skill.name}
                      className={`transition-all duration-500 ${
                        isAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                      data-testid={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-lg">{skill.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {skill.category}
                          </Badge>
                        </div>
                        <span className="text-sm text-muted-foreground font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <Progress 
                        value={isAnimated ? skill.level : 0}
                        className="h-3 mb-2"
                      />
                      
                      <p className="text-sm text-muted-foreground">
                        {skill.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">8+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">150+</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">20+</div>
            <div className="text-sm text-muted-foreground">Software Tools</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
}