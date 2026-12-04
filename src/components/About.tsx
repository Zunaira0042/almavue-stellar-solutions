import { Card, CardContent } from "@/components/ui/card";
import MissionFocusCard from "@/components/MissionFocusCard";
import nebula from "@/assets/almavue-nebula.webp.asset.json";
import galaxy from "@/assets/almavue-galaxy.webp.asset.json";
import earth from "@/assets/almavue-earth.webp.asset.json";
import teamCall from "@/assets/almavue-team-call.webp.asset.json";
import classroom from "@/assets/almavue-classroom.webp.asset.json";
import wellbeingSessionOne from "@/assets/mission/wellbeing-session-1.webp";
import wellbeingSessionTwo from "@/assets/mission/wellbeing-session-2.webp";
import workshopImage from "@/assets/mission/4.png";
import cfoImage from "@/assets/team-cfo.png";
import chroImage from "@/assets/team-chro.png";
import ctoImage from "@/assets/team-cto.png";
import ceoImage from "@/assets/team-ceo.png";
import cmoImage from "@/assets/team-cmo.png";
import jananiImage from "@/assets/Janani.png";
import mennaImage from "@/assets/Menna.png";
import erasmusImage from "@/assets/Erasmus.png";
import AnnaImage from "@/assets/Anna.png";
import juliaImage from "@/assets/Julia.png";
import shellieImage from "@/assets/Shellie.png";
import successImage from "@/assets/Success.png";
import oluwaImage from "@/assets/OluwaBukola.png";
import euniceImage from "@/assets/Eunice.png";
import margaretImage from "@/assets/Margaret.png";
import laibaImage from "@/assets/Laiba.png";
import amandaImage from "@/assets/Amanda.png";



const About = () => {
  const focusAreas = [
    {
      title: "Technology & Space Exploration",
      description:
        "Developing immersive digital experiences and exploring emerging technologies through educational and interactive solutions.",
      images: [
        { src: nebula.url, alt: "A colorful nebula in a deep starfield" },
        { src: galaxy.url, alt: "A luminous spiral galaxy surrounded by stars" },
      ],
    },
    {
      title: "Wellbeing & Social Impact",
      description:
        "Promoting mental wellbeing, human development, and meaningful engagement through initiatives and community activities.",
      images: [
        {
          src: wellbeingSessionOne,
          alt: "Participants joining a youth wellbeing discussion online",
        },
        {
          src: wellbeingSessionTwo,
          alt: "International participants sharing a virtual wellbeing session",
        },
      ],
    },
    {
      title: "Education & Research",
      description:
        "Advancing learning through educational technology, university engagement, workshops, and research.",
      images: [
        { src: classroom.url, alt: "A teacher leading an online lesson for a classroom" },
        { src: workshopImage, alt: "An Almavue workshop with a presenter and audience" },
      ],
    },
    {
      title: "Global Collaboration",
      description:
        "Working with international experts, educators, researchers, institutions, and organizations to create meaningful impact.",
      images: [
        { src: teamCall.url, alt: "Almavue collaborators meeting by video call" },
        { src: earth.url, alt: "Earth viewed from space" },
      ],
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
        <div className="mb-14 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-end">
          <h2 className="text-4xl font-bold md:text-5xl">
            Our{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            At Almavue, we're committed to developing innovative technology that empowers people, advances education, promotes wellbeing, and transforms ideas into meaningful solutions with lasting impact.
          </p>
        </div>

        <div className="mb-24 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {focusAreas.map((area) => (
            <MissionFocusCard
              key={area.title}
              title={area.title}
              description={area.description}
              images={area.images}
            />
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Meet the Minds Behind {" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Almavue
            </span>
          </h3>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto mb-12">
            A diverse group of innovators, engineers, and visionaries working together 
            to build the future of technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="min-h-[250px] bg-gradient-card border-border/50 shadow-card hover:shadow-electric/20 transition-all duration-300">
              <CardContent className="p-8 text-center">
                {member.image ? (
                  <div className="w-40 h-40 rounded-2xl mx-auto mb-4 overflow-hidden">
    <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover"
    />
</div>
                ) : (
                  <div className="w-20 h-20 bg-gradient-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-background">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
<h4 className="text-base font-semibold text-foreground mb-1">
    {member.name}
</h4>

<p className="text-sm text-accent font-medium mb-1">
    {member.role}
</p>

<p className="text-xs text-cyan-300 mb-1">
    {member.country}
</p>

<p className="text-[10px] text-slate-400 leading-relaxed">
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