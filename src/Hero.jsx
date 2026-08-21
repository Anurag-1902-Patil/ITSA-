import React, { useState, useEffect, useRef } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import MaskTextHover from "@/components/ui/mask-text-hover"; 
import OptionWheel from "@/components/ui/OptionWheel"; 
import DomeGallery from "@/components/ui/DomeGallery"; 
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"; 
import AccordionGallery from "@/components/ui/AccordionGallery"; 
import { motion } from "framer-motion"; 
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [showNav, setShowNav] = useState(false);
  const [activeEventIndex, setActiveEventIndex] = useState(0); 
  
  const aboutUsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (aboutUsRef.current) {
        const rect = aboutUsRef.current.getBoundingClientRect();
        setShowNav(rect.top <= window.innerHeight * 0.8);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Home", icon: <IconHome className="h-full w-full text-neutral-500" />, href: "#home" },
    { title: "Our Events", icon: <IconCalendarEvent className="h-full w-full text-neutral-500" />, href: "#events" },
    { title: "Our Team", icon: <IconUsers className="h-full w-full text-neutral-500" />, href: "#team" },
    { title: "Contact Us", icon: <IconPhone className="h-full w-full text-neutral-500" />, href: "#contact" },
  ];

  const eventItems = ["Hackathons", "Technical Sessions", "Workshops", "Coding Competitions", "Guest Sessions", "Student Events", "Industry Interaction", "Community Activities"];
  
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
      id: "web", title: "WEB TEAM", description: "The architects behind our digital presence.", accent: "#FF9FFC",
      items: [
        { image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=900", label: "Harsh Baviskar - Head" }, 
        { image: "/team/Soham_Kangle_Web_Head.png", style: { objectFit: "cover", objectPosition: "center 50%" }  },
        { image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900", label: "Hussain Patanwala - Co-head" }, 
        { image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900", label: "View Members", members: ["Bhagyashree Badgujar", "Vedant Ghevade", "Akshay Jain", "Pranjal Gupta", "Pranav Joshi", "Shravan Chavan", "Madhura Kulkarni", "Rishi Agrawal", "Anurag Patil", "Sanskar Dingare", "Tilak Nagikar"] }
      ]
    },
    {
      id: "tech", title: "TECH TEAM", description: "The core engine driving technical innovation and problem-solving.", accent: "#B497CF",
      items: [
        { image: "/team/AradhanaHingane_TechHead.png", label: "Aradhana Hingane - Head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/Bhakti Vankhade Tech_Core.png", label: "Bhakti Vankhade - Co-head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=900", label: "View Members", members: ["Snehal Narale", "Varad Gupta", "Vinod Mangate", "Prasad Dabhade", "Aryan Rohada", "Omkar Malve", "Sumit Khodake", "Harshwardhan Pandit", "Siddhant Shilawant"] }
      ]
    },
    {
      id: "event", title: "EVENT MANAGEMENT", description: "Executing flawless events and creating unforgettable experiences.", accent: "#5227FF",
      items: [
        { image: "/team/Sanika Deokar event head.jpg", label: "Sanika Deokar - Head" },
        { image: "/team/sakshi_rajmane_event_head.png", label: "Sakshi Rajmane - Head" },
        { image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=900", label: "Vaibhav Bagul - Co-head" }, 
        { image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=900", label: "View Members", members: ["Shruti Rupnar", "Prajakta Mahadik", "Atharava Gore", "Gayatri Lonsane", "Disha Shelke", "Shravan Ganjare", "Viraj Malshikare", "Deep Lokhande", "Dyaneshwar Khodake", "Mansi Phalke", "Hridaya Khare", "Sarvesh Gholap", "Bhumika Kalambe", "Shreya Bhurse", "Tejaswini Mantode", "Rutuja Chambare"] }
      ]
    },
    {
      id: "social", title: "SOCIAL MEDIA TEAM", description: "Building our community and spreading the word.", accent: "#FF9FFC",
      items: [
        { image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900", label: "Prem Jagtap - Head" }, 
        { image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900", label: "Sujal Nanaware - Co-head" }, 
        { image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=900", label: "View Members", members: ["Prithviraj Nikam", "Riddhi Limje", "Avadhoot Jagtap", "Naureen Mulla", "Sandhya Godhade", "Samradnyee Gaikwad", "Dyanashri Donde", "Virendra Kakade"] }
      ]
    },
    {
      id: "pr", title: "OPERATIONS & PR", description: "Managing logistics and building industry relationships.", accent: "#B497CF",
      items: [
        { image: "/team/Aryan Dhamdhere Ops and PR Head.png", label: "Aryan Dhamdhere - Head", style: { objectFit: "cover", objectPosition: "center 10%" } },
        { image: "/team/Tejas Shinde Ops & PR Core Member.jpg", label: "Tejas Shinde - Co-head" },
        { image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=900", label: "View Members", members: ["Nachiket Bedekar", "Siddhi Jain", "Om Muli", "Monisha Gowda", "Ayusha Kale", "Sham Patole", "Shardul Hawaldar", "Sanika Mohite", "Sayali Talekar", "Rutuja Burkule", "Darshika Atram"] }
      ]
    },
    {
      id: "design", title: "DESIGN & PRODUCTION", description: "Crafting the visual identity and aesthetic of ITSA.", accent: "#5227FF",
      items: [
        { image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900", label: "Rudraksha Shete - Head" }, 
        { image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=900", label: "Aditya Kulkarni - Co-head" }, 
        { image: "/team/Neevan Redkar DnP Core.jpeg", label: "Neevan Redkar - Co-head", style: { objectFit: "cover", objectPosition: "center 30%" } },
        { image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=900", label: "View Members", members: ["Om Waghmare", "Nidhi Patil", "Dev Kulriya", "Soham Katkar", "Tanushree Kulkarni"] }
      ]
    },
    {
      id: "finance", title: "FINANCE TEAM", description: "Sustaining the organization with smart budgeting and sponsorship.", accent: "#FF9FFC",
      items: [
        { image: "/team/Harsh_Navare_Finance_Head.jpg", label: "Harsh Navare - Head" , style: { objectFit: "cover", objectPosition: "center 10%" }},
        { image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=900", label: "Raj Borade - Head" }, 
        { image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=900", label: "View Members", members: ["Vedant Ghevade", "Sushrut Paygude", "Devansh Agrawal", "Avanti Kannawar", "Ayush"] }
      ]
    }
  ];

  return (
    <div className="relative w-full bg-black flex flex-col overflow-x-hidden scroll-smooth">
      <div className={`fixed left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-auto transition-all duration-700 ease-in-out ${showNav ? "top-6 opacity-100" : "-top-24 opacity-0"}`}>
        <FloatingDock items={navLinks} desktopClassName="bg-black/50 backdrop-blur-md border border-white/10" mobileClassName="translate-y-0" />
      </div>

      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <Prism animationType="rotate" timeScale={0.5} height={3.5} baseWidth={5.5} scale={3.6} hueShift={0} colorFrequency={1} noise={0} glow={1} />
        </div>
        <div className="relative z-10 w-full text-center pointer-events-auto px-4">
          <TextType text={["WELCOME TO ITSA"]} typingSpeed={100} pauseDuration={2000} showCursor={true} cursorCharacter="_" loop={true} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white uppercase" />
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center justify-start pb-32 pt-10">
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <LiquidEther colors={['#5227FF', '#FF9FFC', '#B497CF']} mouseForce={20} cursorSize={100} isViscous={false} viscous={30} iterationsViscous={32} iterationsPoisson={32} resolution={0.5} isBounce={false} autoDemo={true} autoSpeed={0.5} autoIntensity={2.2} takeoverDuration={0.25} autoResumeDelay={3000} autoRampDuration={0.6} />
        </div>

        <div className="relative z-10 w-full min-h-screen flex items-center justify-center">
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

        <div id="home" ref={aboutUsRef} className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[15vh]">
            <h3 className="text-sm md:text-lg text-[#FF9FFC] font-mono mb-6 uppercase tracking-widest text-center">Home {'>'} About Us</h3>
            
            <MaskTextHover 
              baseText={[{ text: "Information Technology", color: "rgba(255,255,255,0.15)" }, { text: "Students Association (ITSA)", color: "rgba(255,255,255,0.15)" }]} 
              revealText={[{ text: "Information Technology", color: "#ffffff" }, { text: "Students Association (ITSA)", color: "#FF9FFC" }]} 
              maskSize={350} 
              className="w-full py-10" 
              baseLayerClassName="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter" 
              revealLayerClassName="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter" 
            />

            <div className="max-w-4xl mt-12 text-center text-neutral-300 space-y-6 text-lg md:text-xl font-light leading-relaxed">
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

        {/* EVENTS SECTION - REDESIGNED FOR BETTER DISTRIBUTION & SCROLL SYNC */}
        <div id="events" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[35vh]">
          <h3 className="text-sm md:text-lg text-[#B497CF] font-mono mb-8 uppercase tracking-widest text-center">Explore {'>'} Our Events</h3>
          
          {/* Changed grid layout from 50/50 to a 5/7 ratio to give the gallery more breathing room */}
          <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Side: Option Wheel (Col Span 5) */}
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
            
            {/* Right Side: Sliding Gallery Column (Col Span 7) */}
            <div className="h-[500px] lg:h-[650px] lg:col-span-7 w-full overflow-hidden rounded-xl relative">
              <motion.div 
                className="w-full h-full flex flex-col"
                // This physically slides the entire column of galleries up and down to match the text wheel scroll!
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