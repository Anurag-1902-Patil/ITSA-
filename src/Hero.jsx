import React, { useState, useEffect, useRef } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import {LoopingWords} from "@/components/ui/looping-words";
import MaskTextHover from "@/components/ui/mask-text-hover"; 
import OptionWheel from "@/components/ui/OptionWheel"; // <-- Imported OptionWheel
import { AnimatePresence, motion } from "framer-motion"; // <-- Imported for Gallery Transitions
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [showNav, setShowNav] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [activeEventIndex, setActiveEventIndex] = useState(0); // <-- Tracks the selected Event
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

  // Placeholder images for the gallery (You can replace these URLs with your actual images later!)
  const eventImages = [
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop", // Hackathons
    "https://images.unsplash.com/photo-1544144433-d50aff500b91?q=80&w=1000&auto=format&fit=crop", // Technical Sessions
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop", // Workshops
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop", // Coding Comp
    "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop", // Guest Sessions
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop", // Student Events
    "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1000&auto=format&fit=crop", // Industry
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop"  // Community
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
              <Terminal
                commands={["ssh guest@pvgcoet.edu", "./start_itsa_core.sh", "cat /etc/itsa/motto.txt", "echo $SESSION_YEAR"]}
                outputs={{
                  0: ["✔ Connected to PVG’s College of Engineering and Technology, Pune server."],
                  1: ["Loading student modules...", "Information Technology Students Association", "(ITSA)"],
                  2: ["> 'By the students, for the students'"],
                  3: ["2026–27", "✔ System ready."]
                }}
                typingSpeed={45} delayBetweenCommands={1200}
              />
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
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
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
              ITSA provides students with opportunities to learn beyond the classroom, explore technology, participate in events, collaborate with peers, and take up responsibilities that help them grow personally and professionally. Through technical events, workshops, hackathons, competitions, sessions, and various student activities, ITSA aims to create a community where students can learn, build, connect, and lead.
            </p>
        </div>

        {/* 4. OUR EVENTS SECTION (NEW!) */}
        <div id="events" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[35vh]">
          
          <h3 className="text-sm md:text-lg text-[#B497CF] font-mono mb-16 uppercase tracking-widest text-center">
            Explore {'>'} Our Events
          </h3>

          <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Side: The 3D Option Wheel */}
            <div className="h-[450px] w-full flex items-center justify-center overflow-hidden">
              <OptionWheel
                items={eventItems}
                defaultSelected={0}
                textColor="rgba(255,255,255,0.2)"
                activeColor="#ffffff"
                side="left"
                fontSize={2.5}
                spacing={1.8}
                curve={1.2}
                tilt={6}
                blur={1.5}
                onChange={(index) => setActiveEventIndex(index)}
              />
            </div>

            {/* Right Side: Animated Image Gallery */}
            <div className="relative h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/40 backdrop-blur-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeEventIndex}
                  src={eventImages[activeEventIndex]}
                  alt={eventItems[activeEventIndex]}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Gradient overlay to make the text pop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-8">
                <AnimatePresence mode="wait">
                  <motion.h4
                    key={`title-${activeEventIndex}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-4xl font-black text-white tracking-tight uppercase"
                  >
                    {eventItems[activeEventIndex]}
                  </motion.h4>
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}