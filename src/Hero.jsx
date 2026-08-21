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
import DomeGallery from "@/components/ui/DomeGallery"; // <-- Imported DomeGallery!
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

  // Nested image arrays for each event type (The Dome uses these to build the sphere)
  const eventImageSets = [
    // 0: Hackathons
    [
      { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 1" },
      { src: "https://images.unsplash.com/photo-1528310901248-2c28fdc115e4?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 2" },
      { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=700&auto=format&fit=crop", alt: "Hackathon 3" }
    ],
    // 1: Technical Sessions
    [
      { src: "https://images.unsplash.com/photo-1544144433-d50aff500b91?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 1" },
      { src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 2" },
      { src: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=700&auto=format&fit=crop", alt: "Tech Session 3" }
    ],
    // 2: Workshops
    [
      { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=700&auto=format&fit=crop", alt: "Workshop 1" },
      { src: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?q=80&w=700&auto=format&fit=crop", alt: "Workshop 2" },
      { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=700&auto=format&fit=crop", alt: "Workshop 3" }
    ],
    // 3: Coding Competitions
    [
      { src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=700&auto=format&fit=crop", alt: "Coding 1" },
      { src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=700&auto=format&fit=crop", alt: "Coding 2" },
      { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=700&auto=format&fit=crop", alt: "Coding 3" }
    ],
    // 4: Guest Sessions
    [
      { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=700&auto=format&fit=crop", alt: "Guest 1" },
      { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=700&auto=format&fit=crop", alt: "Guest 2" },
      { src: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=700&auto=format&fit=crop", alt: "Guest 3" }
    ],
    // 5: Student Events
    [
      { src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=700&auto=format&fit=crop", alt: "Event 1" },
      { src: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=700&auto=format&fit=crop", alt: "Event 2" },
      { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=700&auto=format&fit=crop", alt: "Event 3" }
    ],
    // 6: Industry Interaction
    [
      { src: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=700&auto=format&fit=crop", alt: "Industry 1" },
      { src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=700&auto=format&fit=crop", alt: "Industry 2" },
      { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=700&auto=format&fit=crop", alt: "Industry 3" }
    ],
    // 7: Community Activities
    [
      { src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=700&auto=format&fit=crop", alt: "Community 1" },
      { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=700&auto=format&fit=crop", alt: "Community 2" },
      { src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=700&auto=format&fit=crop", alt: "Community 3" }
    ]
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

        {/* 4. OUR EVENTS SECTION (DomeGallery & OptionWheel) */}
        <div id="events" className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pointer-events-auto px-4 md:px-12 mt-[35vh]">
          
          <h3 className="text-sm md:text-lg text-[#B497CF] font-mono mb-8 uppercase tracking-widest text-center">
            Explore {'>'} Our Events
          </h3>

          <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Side: The 3D Option Wheel */}
            <div className="h-[500px] w-full flex items-center justify-center overflow-hidden">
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

            {/* Right Side: The Interactive Dome Gallery! */}
            {/* We force a re-render of the dome when the category changes by using a key */}
            <div className="relative h-[550px] w-full rounded-2xl overflow-hidden border border-white/5 bg-black/40 backdrop-blur-md">
                
                {/* The glowing title floating over the Dome */}
                <div className="absolute top-8 left-8 z-50 pointer-events-none">
                  <AnimatePresence mode="wait">
                    <motion.h4
                      key={`title-${activeEventIndex}`}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-3xl font-black text-white tracking-tight uppercase drop-shadow-lg"
                    >
                      {eventItems[activeEventIndex]}
                    </motion.h4>
                  </AnimatePresence>
                </div>
                
                {/* The 3D Dome */}
                <div className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing">
                  <DomeGallery 
                    key={activeEventIndex} // Forces the dome to rebuild with new images instantly
                    images={eventImageSets[activeEventIndex]}
                    fit={0.8}
                    minRadius={600}
                    maxVerticalRotationDeg={0}
                    segments={34}
                    dragDampening={2}
                    grayscale={true}
                    overlayBlurColor="#000000" // Matches the black background perfectly
                  />
                </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}