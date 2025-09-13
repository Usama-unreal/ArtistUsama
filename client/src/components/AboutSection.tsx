import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Download, Award, Users, Calendar } from "lucide-react";
import MagneticButton from "./MagneticButton";
import profileImage from "@assets/generated_images/Professional_artist_headshot_portrait_35684f42.png";

export default function AboutSection() {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const achievements = [
    { icon: <Award className="w-5 h-5" />, label: "Professional Projects", count: "50+" },
    { icon: <Users className="w-5 h-5" />, label: "VR Experiences", count: "15+" },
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
                  alt="Mohd Usama Khan - Unreal Engine Artist"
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
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Unreal Expertise
              </h2>
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                Creating Immersive Digital Experiences
              </p>
            </div>

            <div className="space-y-6 text-foreground/90 leading-relaxed">
              <p>
                I'm an <span className="text-primary font-medium">Unreal Engine Artist</span> with 6 years of specialized experience 
                in creating immersive digital experiences. Currently working at <span className="text-primary font-medium">Double Negative Pvt Ltd</span> 
                since September 2022, where I leverage Unreal Engine's cutting-edge capabilities to build interactive walkthroughs, 
                VR experiences, and real-time visualizations.
              </p>
              
              <p>
                I combine technical programming skills in <span className="text-primary font-medium">C++ and Python</span> with artistic vision 
                to create optimized, interactive projects. My expertise extends to advanced Unreal features like 
                Lumen global illumination, Path Tracing, Blueprint visual scripting, and Procedural Content Generation (PCG).
              </p>

              <p>
                From exterior architectural walkthroughs to complex interior visualizations, I've delivered 
                professional projects that showcase both technical excellence and visual storytelling. 
                I also work with traditional 3D tools like <span className="text-primary font-medium">3ds Max, Corona, and V-Ray</span>, 
                along with compositing knowledge in DaVinci Resolve and Nuke.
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
                onClick={handleViewCredentials}
                data-testid="button-view-credentials"
                intensity={35}
              >
                View Credentials
              </MagneticButton>
            </div>

            {/* Quote */}
            <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground">
              "Real-time rendering isn't just about speed—it's about creating interactive experiences 
              that allow users to explore and connect with digital worlds."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}