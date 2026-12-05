
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe, Rocket } from "lucide-react";
import MindCareVideo from "@/assets/MCV.mp4";
import SpaceVideo from "@/assets/Space.mp4";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "MindCare",
      category: "Global Wellbeing & Human Development",
      description:
        "MindCare is a global initiative advancing mental wellbeing, personal growth and purposeful development. Through international programs, expert-led sessions, educational workshops and community engagement, it connects young people, professionals, institutions and organizations with opportunities for awareness, guidance and meaningful development.",
      video: MindCareVideo,
      impact:
        "Building more informed, resilient and empowered individuals and communities through wellbeing education, professional engagement and accessible guidance.",
      icon: <Globe className="w-6 h-6 text-accent" />,
      status: "Live",
      buttonText: "Explore MindCare",
      link: "https://mindcare.almavue.com/",
    },
    {
      id: 2,
      title: "SpaceX VR",
      category: "Immersive Space Science & Education",
      description:
        "SpaceX VR is an educational virtual reality experience that brings the universe closer through immersive exploration. It introduces learners and space enthusiasts to planets, galaxies, nebulae and complex scientific concepts, encouraging curiosity and a deeper understanding of the cosmos.",
      video: SpaceVideo,
      impact:
        "Making space science and astronomy more engaging and accessible through immersive learning and exploration.",
      icon: <Rocket className="w-6 h-6 text-electric" />,
      status: "Live",
      buttonText: "View on Meta Quest",
      link: "https://www.meta.com/experiences/spacex/1399823796544934/",
    },
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      Live: "bg-accent/20 text-accent border-accent/30",
      Beta: "bg-silver/20 text-silver border-silver/30",
      Completed: "bg-accent/20 text-accent border-accent/30",
    };

    return statusConfig[status] || statusConfig.Live;
  };

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Projects & Initiatives
            </span>
          </h2>

          <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
            Initiatives advancing human wellbeing, education and immersive
            experiences through meaningful innovation and global engagement.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="overflow-hidden border-border/40 shadow-xl hover:shadow-glow/20 transition-all duration-500 bg-gradient-to-b from-card/90 to-muted/30 flex flex-col"
            >
              {/* Project Video */}
              <div className="w-full overflow-hidden">
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                  className="w-full h-64 md:h-72 object-cover"
                />
              </div>

              {/* Project Content */}
              <CardContent className="p-7 lg:p-8 flex flex-col flex-1">

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {project.icon}

                  <Badge className={getStatusBadge(project.status)}>
                    {project.status}
                  </Badge>

                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>

                <h3 className="text-3xl font-bold mb-4 text-foreground">
                  {project.title}
                </h3>

                <p className="text-base text-foreground/80 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mb-8">
                  <p className="text-sm font-medium text-accent mb-2">
                    Our Impact
                  </p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {project.impact}
                  </p>
                </div>

                <div className="mt-auto">
                  <Button
                    size="lg"
                    className="bg-gradient-accent text-background hover:shadow-glow transition-all"
                    onClick={() => window.open(project.link, "_blank", "noopener,noreferrer")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {project.buttonText}
                  </Button>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;