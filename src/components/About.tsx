import { Card, CardContent } from "@/components/ui/card";


import { useEffect, useState } from "react";

import vr1 from "@/assets/mission/vr/1.png";
import vr2 from "@/assets/mission/vr/2.png";
import vr3 from "@/assets/mission/vr/3.png";
import vr4 from "@/assets/mission/vr/4.png";

import edu1 from "@/assets/mission/education/1.png";
import edu2 from "@/assets/mission/education/2.png";
import edu3 from "@/assets/mission/education/3.png";
import edu4 from "@/assets/mission/education/4.png";

import well1 from "@/assets/mission/wellbeing/1.png";
import well2 from "@/assets/mission/wellbeing/2.png";
import well3 from "@/assets/mission/wellbeing/3.png";
import well4 from "@/assets/mission/wellbeing/4.png";


import cfoImage from "@/assets/team/team-cfo.png";
import chroImage from "@/assets/team/team-chro.png";
import ctoImage from "@/assets/team/team-cto.png";
import ceoImage from "@/assets/team/team-ceo.png";
import cmoImage from "@/assets/team/team-cmo.png";

import jananiImage from "@/assets/team/Janani.png";
import mennaImage from "@/assets/team/Menna.png";
import erasmusImage from "@/assets/team/Erasmus.png";
import AnnaImage from "@/assets/team/Anna.png";
import juliaImage from "@/assets/team/Julia.png";
import shellieImage from "@/assets/team/Shellie.png";
import successImage from "@/assets/team/Success.png";
import oluwaImage from "@/assets/team/OluwaBukola.png";
import euniceImage from "@/assets/team/Eunice.png";
import margaretImage from "@/assets/team/Margaret.png";
import laibaImage from "@/assets/team/Laiba.png";
import amandaImage from "@/assets/team/Amanda.png";
import emadImage from "@/assets/team/Emad.png";

const MissionImageCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const HOLD_DURATION = 5800;
    const FADE_DURATION = 1800;

    let holdTimeout: number;
    let fadeTimeout: number;
    let isCancelled = false;

    const scheduleTransition = () => {
      holdTimeout = window.setTimeout(() => {
        if (isCancelled) return;

        setIsFading(true);

        fadeTimeout = window.setTimeout(() => {
          if (isCancelled) return;

          setCurrentIndex((index) => (index + 1) % images.length);
          setNextIndex((index) => (index + 1) % images.length);
          setIsFading(false);

          scheduleTransition();
        }, FADE_DURATION);
      }, HOLD_DURATION);
    };

    scheduleTransition();

    return () => {
      isCancelled = true;
      window.clearTimeout(holdTimeout);
      window.clearTimeout(fadeTimeout);
    };
  }, [images.length]);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
      <img
        src={images[currentIndex]}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
          isFading ? "opacity-0" : "opacity-100"
        }`}
      />

      <img
        src={images[nextIndex]}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
          isFading ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

const About = () => {
const missionAreas = [
  {
    title: "Immersive Technology & VR",
    description:
      "Creating immersive experiences that bring ideas to life through virtual reality, exploration and interactive technology.",
    images: [vr1, vr2, vr3, vr4],
  },
  {
    title: "Education & Knowledge Exchange",
    description:
      "Connecting learners and institutions through educational sessions, workshops and knowledge-sharing initiatives.",
    images: [edu1, edu2, edu3, edu4],
  },
  {
    title: "Mental Wellbeing & Social Impact",
    description:
      "Promoting mental wellbeing and community awareness through MindCare and initiatives that support individuals and communities.",
    images: [well1, well2, well3, well4],
  },
];
  const team = [
{
    name: "Shagufta Naz",
    role: "Chair Person",
    country: "Pakistan",
    specialization: "Social Impact | Social Services",
    image: ceoImage,
},
{
    name: "Tanja Schmid",
    role: "Chief Marketing Officer (CMO)",
    country: "Germany",
    specialization: "Marketing | Branding",
    image: cmoImage,
},

 {
    name: "Zunaira Nazir",
    role: "Chief Technical Officer (CTO)",
    country: "Pakistan",
    specialization: "Unity | Web | XR",
    image: ctoImage,
},
{
  name: "Emad Alrabay'ah",
  role: "Strategic Partnerships Manager",
  country: "Jordan",
  specialization: "Business Development | MENA",
  image: emadImage,
},
{
    name: "Nudrat Naem",
    role: "Chief Human Resources Officer (CHRO)",
    country: "Pakistan",
    specialization: "Talent | Leadership",
    image: chroImage,
},
{
    name: "Janani Jeyaprakash",
    role: "Product Experience Designer",
    country: "India",
    specialization: "UI/UX | Research",
    image: jananiImage,
},
{
    name: "Menna Younis",
    role: "Product Experience Designer",
    country: "Egypt",
    specialization: "UI/UX | Product Design",
    image: mennaImage,
},
{
    name: "Erasmus Okiror",
    role: "XR & Unity Developer",
    country: "Uganda",
    specialization: "VR | Unity | XR",
    image: erasmusImage,
},
{
    name: "Anna",
    role: "Mental Wellness Expert",
    country: "Ukraine",
    specialization: "Wellness | Support",
    image: AnnaImage,
},
{
    name: "Julia Zielina",
    role: "Relationship & Wellness Expert",
    country: "Poland",
    specialization: "Relationships | Wellness",
    image: juliaImage,
},
{
    name: "Shellie R. Warren",
    role: "Personal Growth & Wellness Coach",
    country: "United States",
    specialization: "Growth | Mindset",
    image: shellieImage,
},
{
    name: "Amanda Almeida",
    role: "Mental Wellness Expert",
    country: "Brazil",
    specialization: "Anxiety | Support",
    image: amandaImage,
},
{
    name: "Success Smith",
    role: "Mental Wellness Specialist",
    country: "Nigeria",
    specialization: "Resilience | Growth",
    image: successImage,
},
{
    name: "Oluwabukola A.",
    role: "Behavioral Wellness Specialist",
    country: "Nigeria",
    specialization: "Trauma | CBT",
    image: oluwaImage,
},
{
    name: "Eunice W.",
    role: "Mental Wellness Consultant",
    country: "Kenya",
    specialization: "Anxiety | Trauma",
    image: euniceImage,
},
{
    name: "Margaret Vasileva",
    role: "Mental Wellness Expert",
    country: "Bulgaria",
    specialization: "Trauma | Reflection",
    image: margaretImage,
},
{
    name: "Laiba Tariq",
    role: "Psychotherapy Specialist",
    country: "Pakistan",
    specialization: "CBT | DBT",
    image: laibaImage,
},
];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Mission Statement */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
At Almavue, we're committed to developing innovative technology that empowers people, advances education, promotes wellbeing, and transforms ideas into meaningful solutions with lasting impact.
          </p>
        </div>


{/* Mission Areas */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
  {missionAreas.map((area, index) => (
    <div key={index} className="group">
      <div className="overflow-hidden rounded-2xl mb-5 shadow-card">
        <MissionImageCarousel images={area.images} />
      </div>

      <h3 className="text-xl font-semibold mb-3 text-foreground">
        {area.title}
      </h3>

      <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
        {area.description}
      </p>
    </div>
  ))}
</div>

        
       
        {/* Team Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Meet the Minds Behind{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Almavue
            </span>
          </h3>

          <p className="text-sm md:text-base text-foreground/70 max-w-2xl mx-auto">
            Bringing together diverse expertise and international perspectives
            to advance technology, education, wellbeing and meaningful social impact.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {team.map((member, index) => (
            <Card
              key={index}
              className="bg-gradient-card border-border/50 shadow-card hover:shadow-electric/20 transition-all duration-300"
            >
              <CardContent className="p-3 text-center">
                {member.image ? (
                  <div className="w-24 h-24 rounded-xl mx-auto mb-3 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-gradient-accent rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <span className="text-xl font-bold text-background">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                )}

                <h4 className="text-sm font-semibold text-foreground leading-tight mb-1">
                  {member.name}
                </h4>

                <p className="text-xs text-accent font-medium leading-snug mb-1">
                  {member.role}
                </p>

                <p className="text-[11px] text-cyan-300 mb-1">
                  {member.country}
                </p>

                <p className="text-[10px] text-slate-400 leading-snug">
                  {member.specialization}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
       </div>
    </section>
  );
};

export default About;