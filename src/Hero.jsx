import React, { useState, useEffect, useRef } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import { LoopingWords } from "@/components/ui/looping-words";
import MaskTextHover from "@/components/ui/mask-text-hover"; 
import OptionWheel from "@/components/ui/OptionWheel"; 
import DomeGallery from "@/components/ui/DomeGallery"; 
import { HeroParallax } from "@/components/ui/hero-parallax"; // <-- Imported Team Parallax
import { AnimatePresence, motion } from "framer-motion"; 
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [showNav, setShowNav] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [activeEventIndex, setActiveEventIndex] = useState(0); 
  const [selectedMember, setSelectedMember] = useState(null); // <-- Tracks the clicked team member
  const contentRef = useRef(null);

  // Scroll listener to show navbar
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const rect = contentRef.current.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.15) {
          setShowNav(true);
        } else {
          setShowNav(false);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Defined Nav Links
  const navLinks = [
    { title: "Home", icon: <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#home" },
    { title: "Our Events", icon: <IconCalendarEvent className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#events" },
    { title: "Our Team", icon: <IconUsers className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#team" },
    { title: "Contact Us", icon: <IconPhone className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#contact" },
  ];

  // Data for Looping Words
  const actionWords = ["Learn", "Build", "Connect", "Lead"];
  const actionDescriptions = [
    "Explore beyond the classroom.\nTechnical sessions, workshops, discussions, and knowledge-sharing opportunities.",
    "Turn ideas into something real.\nHackathons, projects, coding activities, and practical experiences.",
    "Grow together.\nBuild connections with peers, seniors, alumni, industry professionals, and the wider IT community.",
    "Take ownership. Create impact.\nDevelop leadership, communication, teamwork, event-management, and organizational skills."
  ];

  // Data for Events Section
  const eventItems = ["Hackathons", "Technical Sessions", "Workshops", "Coding Competitions", "Guest Sessions", "Student Events", "Industry Interaction", "Community Activities"];
  const eventImageSets = [
    [{ src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 1" }, { src: "https://images.unsplash.com/photo-1528310901248-2c28fdc115e4?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 2" }, { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 3" }],
    [{ src: "https://images.unsplash.com/photo-1544144433-d50aff500b91?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 1" }, { src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 2" }, { src: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 3" }],
    [{ src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=700&auto=format&fit=crop", alt: "Workshop 1" }, { src: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=700&auto=format&fit=crop", alt: "Workshop 2" }, { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=700&auto=format&fit=crop", alt: "Workshop 3" }],
    [{ src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=700&auto=format&fit=crop", alt: "Coding 1" }, { src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=700&auto=format&fit=crop", alt: "Coding 2" }, { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop", alt: "Coding 3" }],
    [{ src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=700&auto=format&fit=crop", alt: "Guest 1" }, { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=700&auto=format&fit=crop", alt: "Guest 2" }, { src: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=700&auto=format&fit=crop", alt: "Guest 3" }],
    [{ src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=700&auto=format&fit=crop", alt: "Event 1" }, { src: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=700&auto=format&fit=crop", alt: "Event 2" }, { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=700&auto=format&fit=crop", alt: "Event 3" }],
    [{ src: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=700&auto=format&fit=crop", alt: "Industry 1" }, { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700&auto=format&fit=crop", alt: "Industry 2" }, { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=700&auto=format&fit=crop", alt: "Industry 3" }],
    [{ src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=700&auto=format&fit=crop", alt: "Community 1" }, { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=700&auto=format&fit=crop", alt: "Community 2" }, { src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=700&auto=format&fit=crop", alt: "Community 3" }]
  ];

  // Data for Team Parallax Section (15 placeholders - 3 rows of 5)
  const teamMembers = [
    { title: "Alex Sharma", role: "President", thumbnail: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop" },
    { title: "Priya Patel", role: "Vice President", thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop" },
    { title: "Rahul Verma", role: "Secretary", thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" },
    { title: "Neha Singh", role: "Treasurer", thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" },
    { title: "Vikram Das", role: "Technical Head", thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop" },
    { title: "Ananya Roy", role: "Events Head", thumbnail: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop" },
    { title: "Karan Mehta", role: "PR & Outreach", thumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop" },
    { title: "Riya Kapoor", role: "Design Head", thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop" },
    { title: "Arjun Nair", role: "Web Master", thumbnail: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop" },
    { title: "Sneha Gupta", role: "Content Head", thumbnail: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop" },
    { title: "Rohan Joshi", role: "Operations", thumbnail: "https://images.unsplash.com/photo-1488161628813-04466f872507?q=80&w=600&auto=format&fit=crop" },
    { title: "Meera Reddy", role: "Logistics", thumbnail: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=600&auto=format&fit=crop" },
    { title: "Aditya Jain", role: "Sponsorship", thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop" },
    { title: "Kavya Menon", role: "Social Media", thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&auto=format&fit=crop" },
    { title: "Varun Desai", role: "Alumni Relations", thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <div className="relative w-full bg-black flex flex-col overflow-x-hidden scroll-smooth">
      
      {/* GLOBAL NAVBAR */}
      <div 
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-auto transition-all duration-700 ease-in-out ${
          showNav ? "top-6 opacity-100" : "-top-24 opacity-0"
        }`}
      >
        <FloatingDock 
          items={navLinks} 
          desktopClassName="bg-black/50 backdrop-blur-md border border-white/10" 
          mobileClassName="translate-y-0"
        />
      </div>

      {/* POPUP MODAL FOR TEAM MEMBERS */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)} // Closes when clicking outside
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the card
              className="bg-[#181825] border border-white/10 rounded-3xl overflow-hidden max-w-3xl w-full flex flex-col md:flex-row shadow-2xl relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedMember(null)} 
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/80 flex items-center justify-center transition-all"
              >
                ✕
              </button>

              {/* Image Side */}
              <div className="w-full md:w-1/2 h-[300px] md:h-[400px] relative">
                <img src={selectedMember.thumbnail} alt={selectedMember.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181825] via-transparent to-transparent md:bg-gradient-to-l md:from-[#181825]"></div>
              </div>

              {/* Text Side */}
              <div className="p-8 md:p-10 w-full md:w-1/2 flex flex-col justify-center">
                <p className="text-[#FF9FFC] font-mono text-sm mb-2 uppercase tracking-widest">{selectedMember.role}</p>
                <h3 className="text-4xl font-black text-white mb-6 leading-tight">{selectedMember.title}</h3>
                <p className="text-white/60 leading-relaxed font-light">
                  Dedicated member of the ITSA core committee, working tirelessly to bring technical excellence, leadership, and collaborative spirit to the PVG's COET student community.
                </p>
                
                {/* Social Links Placeholder */}
                <div className="flex gap-4 mt-8">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 cursor-pointer transition-colors">in</div>
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 cursor-pointer transition-colors">GH</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* PAGE 1: The Title Section (Prism Background) */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <Prism animationType="rotate" timeScale={0.5} height={3.5} baseWidth={5.5} scale={3.6} hueShift={0} colorFrequency={1} noise={0} glow={1} />
        </div>
        <div className="relative z-10 w-full text-center pointer-events-auto px-4">
          <TextType text={["WELCOME TO ITSA"]} typingSpeed={100} pauseDuration={2000} showCursor={true} cursorCharacter="_" loop={false} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white uppercase" />
        </div>
      </div>

      {/* PAGE 2 & ONWARDS: LiquidEther Background wrapper */}
      <div className="relative z-10 w-full flex flex-col items-center justify-start pb-32 pt-10">
        
        {/* The Liquid Ether Background */}
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <LiquidEther colors={['#5227FF', '#FF9FFC', '#B497CF']} mouseForce={20} cursorSize={100} isViscous={false} viscous={30} iterationsViscous={32} iterationsPoisson={32} resolution={0.5} isBounce={false} autoDemo={true} autoSpeed={0.5} autoIntensity={2.2} takeoverDuration={0.25} autoResumeDelay={3000} autoRampDuration={0.6} />
        </div>

        {/* 1. The Macbook Foreground */}
        <div className="relative z-10 w-full min-h-screen flex items-center justify-center">
          <MacbookScroll title={<span className="hidden"></span>} showGradient={false}>
            <div className="h-full w-full bg-black flex items-center justify-center p-4">
              <Terminal commands={["ssh guest@pvgcoet.edu", "./start_itsa_core.sh", "cat /etc/itsa/motto.txt", "echo $SESSION_YEAR"]} outputs={{ 0: ["✔ Connected to PVG’s College of Engineering and Technology, Pune server."], 1: ["Loading student modules...", "Information Technology Students Association", "(ITSA)"], 2: ["> 'By the students, for the students'"], 3: ["2026–27", "✔ System ready."] }} typingSpeed={45} delayBetweenCommands={1200} />
            </div>
          </MacbookScroll>
        </div>

        {/* 2. Looping Words + MacOS Card */}
        <div ref={contentRef} className="relative z-10 w-full min-h-screen flex items-center justify-center pointer-events-auto mt-[10vh] px-4 md:px-12">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <div className="w-full flex justify-center lg:justify-start">
                <LoopingWords words={actionWords} selectorColor="#FF9FFC" activeColor="white" inactiveColor="rgba(255,255,255,0.3)" duration={1.2} interval={4} onIndexChange={setActiveWordIndex} />
              </div>
              <div className="w-full flex justify-center lg:justify-end">
                <div className="w-full max-w-lg rounded-xl bg-[#1e1e2e]/90 backdrop-blur-md shadow-2xl border border-white/10 overflow-hidden">
                   <div className="flex items-center px-4 py-3 bg-[#181825] border-b border-white/5 space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div><div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div><div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                      <div className="ml-4 text-xs font-mono text-gray-500">itsa_core/{actionWords[activeWordIndex]?.toLowerCase()}.js</div>
                   </div>
                   <div className="p-6 h-[280px] text-white/90 font-mono text-sm md:text-base leading-relaxed">
                      <div><span className="text-[#cba6f7]">const</span> <span className="text-[#89b4fa]">executeAction</span> <span className="text-[#89dceb]">=</span> <span className="text-[#cba6f7]">useCallback</span><span className="text-[#f9e2af]">(</span>() <span className="text-[#cba6f7]">=&gt;</span> {'{'}</div>
                      <div className="pl-4 mt-2">
                        <span className="text-[#a6e3a1]">/*</span>
                        <div className="pl-4 py-2 min-h-[100px] text-[#a6e3a1]/80 italic border-l-2 border-white/10 ml-2">
                            <TextType key={activeWordIndex} text={[actionDescriptions[activeWordIndex] || ""]} typingSpeed={25} showCursor={true} cursorCharacter="|" loop={false} />
                        </div>
                        <span className="text-[#a6e3a1]">*/</span>
                      </div>
                      <div className="mt-2 text-white/50">{'}'}, [<span className="text-[#f38ba8]">{actionWords[activeWordIndex]?.toLowerCase()}Mode</span>]<span className="text-[#f9e2af]">)</span>;</div>
                   </div>
                </div>
              </div>
            </div>
        </div>
        
        {/* 3. HOME / ABOUT US */}
        <div id="home" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[15vh]">
            <h3 className="text-sm md:text-lg text-[#FF9FFC] font-mono mb-6 uppercase tracking-widest text-center">Home {'>'} About Us</h3>
            <MaskTextHover
              baseText={[{ text: "Information Technology", color: "rgba(255,255,255,0.15)" }, { text: "Students Association (ITSA)", color: "rgba(255,255,255,0.15)" }, { text: "is a student-driven community", color: "rgba(255,255,255,0.15)" }, { text: "at PVG's COET, Pune.", color: "rgba(255,255,255,0.15)" }]}
              revealText={[{ text: "Information Technology", color: "#ffffff" }, { text: "Students Association (ITSA)", color: "#FF9FFC" }, { text: "is a student-driven community", color: "#ffffff" }, { text: "at PVG's COET, Pune.", color: "#B497CF" }]}
              maskSize={350} className="w-full py-10" baseLayerClassName="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter" revealLayerClassName="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter"
            />
            <p className="max-w-4xl text-center text-white/70 text-lg md:text-xl mt-8 leading-relaxed font-light">
              ITSA provides students with opportunities to learn beyond the classroom, explore technology, participate in events, collaborate with peers, and take up responsibilities that help them grow personally and professionally.
            </p>
        </div>

        {/* 4. OUR EVENTS SECTION */}
        <div id="events" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[35vh]">
          <h3 className="text-sm md:text-lg text-[#B497CF] font-mono mb-8 uppercase tracking-widest text-center">Explore {'>'} Our Events</h3>
          <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-[500px] w-full flex items-center justify-center overflow-hidden">
              <OptionWheel items={eventItems} defaultSelected={0} textColor="rgba(255,255,255,0.2)" activeColor="#ffffff" side="left" fontSize={2.5} spacing={1.8} curve={1.2} tilt={6} blur={1.5} onChange={(index) => setActiveEventIndex(index)} />
            </div>
            <div className="relative h-[550px] w-full rounded-2xl overflow-hidden border border-white/5 bg-black/40 backdrop-blur-md">
                <div className="absolute top-8 left-8 z-50 pointer-events-none">
                  <AnimatePresence mode="wait">
                    <motion.h4 key={`title-${activeEventIndex}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.3 }} className="text-3xl font-black text-white tracking-tight uppercase drop-shadow-lg">
                      {eventItems[activeEventIndex]}
                    </motion.h4>
                  </AnimatePresence>
                </div>
                <div className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing">
                  <DomeGallery key={activeEventIndex} images={eventImageSets[activeEventIndex]} fit={0.8} minRadius={600} maxVerticalRotationDeg={0} segments={34} dragDampening={2} grayscale={true} overlayBlurColor="#000000" />
                </div>
            </div>
          </div>
        </div>

        
        {/* 5. OUR TEAM PARALLAX SECTION */}
        <div id="team" className="relative z-10 w-full min-h-screen pointer-events-auto mt-[20vh]">
          <HeroParallax products={teamMembers} onProductClick={(member) => setSelectedMember(member)} />
        </div>

        {/* 6. BOTTOM SPACER / FOOTER */}
        {/* This gives you extra scrolling room so the bottom cards never get cut off! */}
        <div className="w-full h-[40vh] flex items-end justify-center pb-12 pointer-events-auto relative z-10">
           <p className="text-white/30 font-mono text-sm tracking-widest uppercase">
             © 2026-27 ITSA - PVG's COET
           </p>
        </div>

      </div>
    </div>
  );
}