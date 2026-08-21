import React, { useState } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import MaskTextHover from "@/components/ui/mask-text-hover"; 
import OptionWheel from "@/components/ui/OptionWheel"; 
import DomeGallery from "@/components/ui/DomeGallery"; 
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"; 
import AccordionGallery from "@/components/ui/AccordionGallery"; 
import Lanyard from "@/components/ui/Lanyard";
import { motion } from "framer-motion"; 
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [activeEventIndex, setActiveEventIndex] = useState(0); 

  const navLinks = [
    { title: "Home", icon: <IconHome className="h-full w-full text-neutral-500" />, href: "#home" },
    { title: "Our Events", icon: <IconCalendarEvent className="h-full w-full text-neutral-500" />, href: "#events" },
    { title: "Our Team", icon: <IconUsers className="h-full w-full text-neutral-500" />, href: "#team" },
    { title: "Contact Us", icon: <IconPhone className="h-full w-full text-neutral-500" />, href: "#contact" },
  ];

  const eventItems = [
    "Hackathons", 
    "Technical Sessions", 
    "Workshops", 
    "Coding Competitions", 
    "Guest Sessions", 
    "Student Events", 
    "Industry Interaction", 
    "Community Activities"
  ];
  
  const eventImageSets = [
    [
      { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=700", alt: "Hackathon 1" },
      { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=700", alt: "Hackathon 2" },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=700", alt: "Hackathon 3" },
      { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=700", alt: "Hackathon 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1544144433-d50aff500b91?q=80&w=700", alt: "Tech Session 1" },
      { src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=700", alt: "Tech Session 2" },
      { src: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=700", alt: "Tech Session 3" },
      { src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=700", alt: "Tech Session 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=700", alt: "Workshop 1" },
      { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700", alt: "Workshop 2" },
      { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=700", alt: "Workshop 3" },
      { src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=700", alt: "Workshop 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=700", alt: "Coding 1" },
      { src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=700", alt: "Coding 2" },
      { src: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=700", alt: "Coding 3" },
      { src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=700", alt: "Coding 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=700", alt: "Guest 1" },
      { src: "https://images.unsplash.com/photo-1475721025505-c08974ee03fb?q=80&w=700", alt: "Guest 2" },
      { src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=700", alt: "Guest 3" },
      { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=700", alt: "Guest 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=700", alt: "Event 1" },
      { src: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=700", alt: "Event 2" },
      { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=700", alt: "Event 3" },
      { src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=700", alt: "Event 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=700", alt: "Industry 1" },
      { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=700", alt: "Industry 2" },
      { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=700", alt: "Industry 3" },
      { src: "https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=700", alt: "Industry 4" }
    ],
    [
      { src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=700", alt: "Community 1" },
      { src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=700", alt: "Community 2" },
      { src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=700", alt: "Community 3" },
      { src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=700", alt: "Community 4" }
    ]
  ];

  const teamDepartments = [
    {
      id: "web", 
      title: "WEB TEAM", 
      description: "The architects behind our digital presence.", 
      accent: "#FF9FFC",
      items: [
        { image: "/team/Harsh Baviskar_WebTeam.jpg", label: "Harsh Baviskar - Head", style: { objectFit: "cover", objectPosition: "center 25%", transform: "scale(1)"} }, 
        { image: "/team/Soham_Kangle_Web_Head.png", label: "Soham Kangle - Head", style: { objectFit: "cover", objectPosition: "center 50%" } },
        { image: "/team/Screenshot 2026-08-21 232737.png", label: "Hussain Patanwala - Co-head", style: { objectFit: "cover", objectPosition: "center -10%", transform: "scale(0.9)" } }, 
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Bhagyashree Badgujar", "Vedant Ghevade", "Akshay Jain", "Pranjal Gupta", "Pranav Joshi", "Shravan Chavan", "Madhura Kulkarni", "Rishi Agrawal", "Anurag Patil", "Sanskar Dingare", "Tilak Nagikar"] }
      ]
    },
    {
      id: "tech", 
      title: "TECH TEAM", 
      description: "The core engine driving technical innovation and problem-solving.", 
      accent: "#B497CF",
      items: [
        { image: "/team/AradhanaHingane_TechHead.png", label: "Aradhana Hingane - Head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/Bhakti Vankhade Tech_Core.png", label: "Bhakti Vankhade - Co-head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Snehal Narale", "Varad Gupta", "Vinod Mangate", "Prasad Dabhade", "Aryan Rohada", "Omkar Malve", "Sumit Khodake", "Harshwardhan Pandit", "Siddhant Shilawant"] }
      ]
    },
    {
      id: "event", 
      title: "EVENT MANAGEMENT", 
      description: "Executing flawless events and creating unforgettable experiences.", 
      accent: "#5227FF",
      items: [
        { image: "/team/Sanika Deokar event head.jpg", label: "Sanika Deokar - Head", style: {objectFit: "cover", objectPosition: "center 65%", transform: "scale(1.2)"} },
        { image: "/team/sakshi_rajmane_event_head.png", label: "Sakshi Rajmane - Head" },
        { image: "/team/Vaibhav Bagul.jpg", label: "Vaibhav Bagul - Co-head" }, 
        { image: "/team/backgroundforteam.jpeg", label: "View Members", columns: 2, members: ["Shruti Rupnar", "Prajakta Mahadik", "Atharava Gore", "Gayatri Lonsane", "Disha Shelke", "Shravan Ganjare", "Viraj Malshikare", "Deep Lokhande", "Dyaneshwar Khodake", "Mansi Phalke", "Hridaya Khare", "Sarvesh Gholap", "Bhumika Kalambe", "Shreya Bhurse", "Tejaswini Mantode", "Rutuja Chambare"], style: {fontSize: "1rem"} }
      ]
    },
    {
      id: "social", 
      title: "SOCIAL MEDIA TEAM", 
      description: "Building our community and spreading the word.", 
      accent: "#FF9FFC",
      items: [
        { image: "/team/Prem_Jagtap_Media_Head.HEIC", label: "Prem Jagtap - Head", style: {objectPosition: "70% 40%", transform: "scale(1.2)"} }, 
        { image: "/team/Sujal-Nanaware.jpg", label: "Sujal Nanaware - Co-head", style: {objectPosition: "center 70%"} }, 
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Prithviraj Nikam", "Riddhi Limje", "Avadhoot Jagtap", "Naureen Mulla", "Sandhya Godhade", "Samradnyee Gaikwad", "Dyanashri Donde", "Virendra Kakade"] }
      ]
    },
    {
      id: "pr", 
      title: "OPERATIONS & PR", 
      description: "Managing logistics and building industry relationships.", 
      accent: "#B497CF",
      items: [
        { image: "/team/Aryan Dhamdhere Ops and PR Head.png", label: "Aryan Dhamdhere - Head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/Tejas Shinde Ops & PR Core Member.jpg", label: "Tejas Shinde - Co-head", style: { objectFit: "cover", objectPosition: "center 33%", transform: "scale(2)" } },
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Nachiket Bedekar", "Siddhi Jain", "Om Muli", "Monisha Gowda", "Ayusha Kale", "Sham Patole", "Shardul Hawaldar", "Sanika Mohite", "Sayali Talekar", "Rutuja Burkule", "Darshika Atram"] }
      ]
    },
    {
      id: "design", 
      title: "DESIGN & PRODUCTION", 
      description: "Crafting the visual identity and aesthetic of ITSA.", 
      accent: "#5227FF",
      items: [
        { image: "/team/rutraksh.png", label: "Rudraksha Shete - Head" }, 
        { image: "/team/Aditya_Kulkarni_DesignCore.jpg", label: "Aditya Kulkarni - Co-head", style: {objectFit: "cover", objectPosition: "center 10%", transform: "scale(1.1)"} }, 
        { image: "/team/Neevan Redkar DnP Core.jpeg", label: "Neevan Redkar - Co-head", style: { objectFit: "cover", objectPosition: "center 30%" } },
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Om Waghmare", "Nidhi Patil", "Dev Kulriya", "Soham Katkar", "Tanushree Kulkarni"] }
      ]
    },
    {
      id: "finance", 
      title: "FINANCE TEAM", 
      description: "Sustaining the organization with smart budgeting and sponsorship.", 
      accent: "#FF9FFC",
      items: [
        { image: "/team/Harsh_Navare_Finance_Head.jpg", label: "Harsh Navare - Head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/Raj Borade - Finance Head.jpeg", label: "Raj Borade - Head" }, 
        { image: "/team/backgroundforteam.jpeg", label: "View Members", members: ["Vedant Ghevade", "Sushrut Paygude", "Devansh Agrawal", "Avanti Kannawar", "Ayush"] }
      ]
    }
  ];

  return (
    <div className="relative w-full bg-black flex flex-col overflow-x-hidden scroll-smooth">
      
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 w-full h-screen pointer-events-none">
        <LiquidEther 
          colors={['#FFFFFF', '#8ED6FF', '#4A90E2']} 
          mouseForce={20} 
          cursorSize={100} 
          isViscous={false} 
          viscous={30} 
          iterationsViscous={32} 
          iterationsPoisson={32} 
          resolution={0.5} 
          isBounce={false} 
          autoDemo={true} 
          autoSpeed={0.5} 
          autoIntensity={2.2} 
          takeoverDuration={0.25} 
          autoResumeDelay={3000} 
          autoRampDuration={0.6} 
        />
      </div>

      {/* Permanently Fixed Full-Width Header */}
      <div className="fixed top-0 left-0 z-[100] w-full pt-6 pb-6 bg-black/90 backdrop-blur-xl border-b border-white/5 flex justify-center pointer-events-auto">
        <FloatingDock 
          items={navLinks} 
          desktopClassName="bg-black/60 backdrop-blur-lg border border-white/15 shadow-2xl" 
          mobileClassName="translate-y-0" 
        />
      </div>

      {/* Hero / About Section */}
      <div id="home" className="relative z-10 w-full min-h-screen flex flex-col lg:grid lg:grid-cols-2 items-center justify-center pointer-events-auto px-4 md:px-12 pt-32 pb-24 gap-12">
        
        {/* Left Column: Text Elements */}
        <div className="relative z-20 w-full flex flex-col items-center lg:items-start justify-center">
            <h3 className="text-sm md:text-lg text-[#FF9FFC] font-mono mb-6 uppercase tracking-widest text-center lg:text-left w-full">
              Home {'>'} About Us
            </h3>
            
            {/* Wrapped in a relative container to align the hover mask layers perfectly */}
            <div className="relative w-full flex flex-col items-center lg:items-start">
              <MaskTextHover 
                baseText={[{ text: "Information Technology", color: "rgba(255,255,255,0.15)" }, { text: "Students Association (ITSA)", color: "rgba(255,255,255,0.15)" }]} 
                revealText={[{ text: "Information Technology", color: "#ffffff" }, { text: "Students Association (ITSA)", color: "#FF9FFC" }]} 
                maskSize={350} 
                className="w-full py-10" 
                baseLayerClassName="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-center lg:text-left" 
                revealLayerClassName="absolute inset-0 text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-center lg:text-left pointer-events-none" 
              />
            </div>

            <div className="max-w-2xl mt-8 text-center lg:text-left text-neutral-300 space-y-6 text-base md:text-lg font-light leading-relaxed">
              <p>
                <strong className="text-white font-semibold">Information Technology Students Association (ITSA)</strong> is a student-driven association of the Information Technology Department at PVG’s College of Engineering and Technology, Pune.
              </p>
              <p>
                ITSA provides students with opportunities to learn beyond the classroom, explore technology, participate in events, collaborate with peers, and take up responsibilities that help them grow personally and professionally.
              </p>
              <p>
                Through technical events, workshops, hackathons, competitions, sessions, and various student activities, ITSA aims to create a community where students can learn, build, connect, and lead.
              </p>
            </div>
        </div>

        {/* Right Column: Lanyard 3D Component */}
        <div className="absolute -top-52 -right-[20vw] w-[150vw] lg:w-[80vw] h-[130%] z-30 pointer-events-none">
          <div className="w-full h-full pointer-events-auto">
            <Lanyard 
              position={[0, 0, 30]} 
              fov={20} 
              gravity={[0, -80, -30]} 
              frontImage="/team/logo.png" 
              backImage="/team/logo.png"
              imageFit="contain" 
            />
          </div>
        </div>
          
      </div>

      {/* Lower Sections */}
      <div className="relative z-10 w-full flex flex-col items-center justify-start pb-32 pt-10">
        
        <div className="relative z-10 w-full flex items-center justify-center mb-10">
          <MacbookScroll title={<span className="hidden"></span>} showGradient={false}>
            <div className="h-full w-full bg-black flex items-center justify-center p-4">
              <Terminal 
                commands={["ssh guest@pvgcoet.edu", "./start_itsa_core.sh", "cat /etc/itsa/info.txt", "echo $SESSION_YEAR"]} 
                outputs={{ 
                  0: ["✔ Connected.", "College: PVG’s College of Engineering and Technology, Pune"], 
                  1: ["Loading student modules...", "Club Name: Information Technology Students Association (ITSA)"], 
                  2: ["Tagline: By the students, for the students."],
                  3: ["Academic Year: 2026–27", "✔ System ready."]
                }} 
                typingSpeed={45} 
                delayBetweenCommands={1200} 
              />
            </div>
          </MacbookScroll>
        </div>

        <div id="events" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[50vh]">
          <h3 className="text-sm md:text-lg text-[#B497CF] font-mono mb-8 uppercase tracking-widest text-center">Explore {'>'} Our Events</h3>
          
          <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="h-[500px] lg:h-[650px] lg:col-span-5 w-full flex items-center justify-center overflow-hidden">
              <OptionWheel 
                items={eventItems} 
                defaultSelected={activeEventIndex} 
                onSelect={setActiveEventIndex} 
                textColor="rgba(255,255,255,0.2)" 
                activeColor="#ffffff" 
                side="left" 
              />
            </div>
            
            <div className="h-[500px] lg:h-[650px] lg:col-span-7 w-full overflow-hidden rounded-xl relative">
              <motion.div 
                className="w-full h-full flex flex-col"
                animate={{ y: `-${activeEventIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              >
                {eventImageSets.map((images, index) => (
                  <div key={index} className="w-full h-full flex-shrink-0 flex items-center justify-center relative">
                    <DomeGallery images={images} />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        <div id="team" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[35vh]">
          <h3 className="text-sm md:text-lg text-[#FF9FFC] font-mono mb-2 uppercase tracking-widest text-center">Meet {'>'} The Core Team</h3>
          <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center justify-center mt-10">
            <CardContainer className="inter-var w-full">
              <CardBody className="bg-[#181825]/60 relative group/card border-white/10 w-full md:w-[26rem] h-auto rounded-xl p-8 border backdrop-blur-sm">
                <CardItem translateZ="50" className="text-3xl font-black text-white">Aryan Parihar</CardItem>
                <CardItem as="p" translateZ="60" className="text-[#FF9FFC] font-mono text-sm max-w-sm mt-2">General Secretary (GS)</CardItem>
                <CardItem translateZ="100" className="w-full mt-8">
                  <img src="/team/Aryan Parihar GS.jpg" height="1000" width="1000" className="h-72 w-full object-cover object-top rounded-xl" alt="GS" />
                </CardItem>
              </CardBody>
            </CardContainer>

            <CardContainer className="inter-var w-full">
              <CardBody className="bg-[#181825]/60 relative group/card border-white/10 w-full md:w-[26rem] h-auto rounded-xl p-8 border backdrop-blur-sm">
                <CardItem translateZ="50" className="text-3xl font-black text-white">Aryan Patil</CardItem>
                <CardItem as="p" translateZ="60" className="text-[#B497CF] font-mono text-sm max-w-sm mt-2">Joint General Secretary (JGS)</CardItem>
                <CardItem translateZ="100" className="w-full mt-8">
                  <img src="/team/Aryan Patil JGS.jpg" height="1000" width="1000" className="h-72 w-full object-cover object-center rounded-xl" alt="JGS" />
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>

        {teamDepartments.map((team) => (
          <div key={team.id} className="relative z-10 w-full flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[20vh]">
              <div className="h-24 mb-2 flex justify-center items-center">
                 <TextType text={[team.title]} typingSpeed={120} showCursor={true} cursorCharacter="_" loop={true} className="text-4xl md:text-6xl font-black text-white uppercase tracking-[0.2em] text-center" />
              </div>
              <p className="max-w-2xl text-center text-white/50 text-base md:text-lg mb-10 font-light">{team.description}</p>
              <div className="w-full max-w-7xl shadow-2xl border border-white/5 rounded-2xl overflow-hidden">
                  <AccordionGallery items={team.items} defaultIndex={0} height={500} expandRatio={0.5} accentColor={team.accent} />
              </div>
          </div>
        ))}

        <div className="w-full h-[30vh] flex items-end justify-center pb-12 pointer-events-auto relative z-10 mt-20">
           <p className="text-white/30 font-mono text-sm tracking-widest uppercase">© 2026-27 ITSA - PVG's COET</p>
        </div>

      </div>
    </div>
  );
}