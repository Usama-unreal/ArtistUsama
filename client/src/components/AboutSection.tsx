import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Download, Award, Users, Calendar } from "lucide-react";
import MagneticButton from "./MagneticButton";
import profileImage from "@assets/generated_images/Professional_artist_headshot_portrait_35684f42.png";

export default function AboutSection() {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const achievements = [
    { icon: <Award className="w-5 h-5" />, label: "Hollywood Film Credit", count: "Here (2024)" },
    { icon: <Users className="w-5 h-5" />, label: "Professional Projects", count: "75+" },
    { icon: <Calendar className="w-5 h-5" />, label: "Years Experience", count: "6+" },
  ];

  const specializations = [
    "Unreal Engine Development",
    "VR & Immersive Experiences",
    "3D Walkthroughs",
    "Level Design & Landscapes", 
    "Blueprint Programming",
    "Real-time Ray Tracing",
    "C++ & Python Integration",
    "Path Tracing & Lumen",
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadCV = () => {
    console.log("Download CV clicked");
    const link = document.createElement('a');
    link.href = '/Usama_Khan_CV_2024.pdf';
    link.download = 'Usama_Khan_CV_2024.pdf';
    link.click();
  };

  const handleViewCredentials = () => {
    console.log("View Credentials clicked");
    // todo: remove mock functionality - replace with credentials modal/page
  };

  return (
    <section className="py-24 px-4" data-testid="about-section" ref={sectionRef}>
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image and Stats */}
          <div className={`space-y-8 transition-all duration-700 ${
            isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}>
            {/* Profile Image */}
            <div className="relative group">
              <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-primary/5">
                <img 
                  src={profileImage}
                  alt="Mohd Usama Khan - Hollywood VFX Artist"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold shadow-lg">
                Available for Projects
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-1 gap-4">
              {achievements.map((achievement, index) => (
                <div 
                  key={achievement.label}
                  className={`flex items-center gap-4 p-4 bg-card border rounded-lg hover-elevate transition-all duration-500 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="text-primary">
                    {achievement.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{achievement.count}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={`space-y-8 transition-all duration-700 ${
            isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}>
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Hollywood VFX Artist & 3D Visualization Specialist
              </h2>
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                Film VFX | Commercial Campaigns | Architectural Visualization | Immersive Experiences
              </p>
            </div>

            <div className="space-y-6 text-foreground/90 leading-relaxed">
              <p>
                I'm <span className="text-primary font-medium">Mohd Usama Khan</span>, a Hollywood VFX Artist and 3D Visualization Specialist with 
                <span className="text-primary font-medium">official IMDB credit</span> for major film "Here" (2024) starring Tom Hanks and Robin Wright. 
                With <span className="text-primary font-medium">6+ years of professional expertise</span>, I've delivered 75+ projects spanning 
                Hollywood films, global brand campaigns, and immersive architectural visualizations.
              </p>
              
              <p>
                My professional experience includes contributing to <span className="text-primary font-medium">major Hollywood productions</span> 
                and working with <span className="text-primary font-medium">international brands like LG, Philips, and Tata Motors</span>. 
                I specialize in photorealistic visualization, advanced particle systems, green screen integration, and environment creation 
                using cutting-edge technology including Unreal Engine 5, 3ds Max, and industry-standard VFX pipelines.
              </p>

              <p>
                My technical expertise spans <span className="text-primary font-medium">Hollywood-grade VFX pipelines</span> to commercial 
                advertising and architectural visualization. I excel in <span className="text-primary font-medium">de-aging sequences, 
                environment extensions, camera tracking, and complex compositing</span> while maintaining the highest industry standards 
                for visual quality and technical precision.
              </p>

              <p>
                Recent achievements include contributing to a <span className="text-primary font-medium">$50M+ Hollywood production</span> 
                with Robert Zemeckis, creating global campaigns for Fortune 500 companies, and delivering premium architectural 
                visualizations for international real estate developments. My work consistently meets the demanding standards 
                of Hollywood studios, major advertising agencies, and luxury real estate developers worldwide.
              </p>

              <p>
                Based in <span className="text-primary font-medium">Delhi</span> and collaborating with global studios, I bring 
                Hollywood-level production values to every project. My comprehensive skill set bridges the gap between 
                <span className="text-primary font-medium">cinematic storytelling and technical precision</span>, delivering 
                exceptional results whether for major film productions, international advertising campaigns, or luxury real estate developments.
              </p>
            </div>

            {/* Specializations */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Specializations</h3>
              <div className="flex flex-wrap gap-3">
                {specializations.map((spec, index) => (
                  <Badge 
                    key={spec}
                    variant="secondary"
                    className={`transition-all duration-300 hover-elevate ${
                      isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <MagneticButton 
                size="lg" 
                onClick={handleDownloadCV}
                data-testid="button-download-cv"
                intensity={35}
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </MagneticButton>
              <MagneticButton 
                variant="outline" 
                size="lg"
                onClick={() => window.open('https://www.imdb.com/title/tt18272208/', '_blank', 'noopener,noreferrer')}
                data-testid="button-view-credentials"
                intensity={35}
              >
                View IMDB Credit
              </MagneticButton>
            </div>

            {/* Quote */}
            <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground">
              "I don't just create visualizations — I craft immersive experiences that tell compelling stories. Every detail is 
              meticulously optimized for both visual impact and real-time performance. My goal is to create digital spaces 
              where clients can truly envision their future."
              <cite className="block mt-2 text-sm not-italic font-medium">— Mohd Usama Khan, Unreal Engine Artist</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}