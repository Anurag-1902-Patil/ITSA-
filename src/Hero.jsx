import React, { useState, useEffect, useRef } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import { LoopingWords } from "@/components/ui/looping-words"; // <-- Imported LoopingWords
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [showNav, setShowNav] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState(0); // <-- Tracks the active word
  const contentRef = useRef(null);

  // Scroll listener for the Navigation Bar
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const rect = contentRef.current.getBoundingClientRect();
        // Triggers just as the top of the next section enters the top 15% of the screen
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

  const navLinks = [
    { title: "Home", icon: <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#" },
    { title: "Our Events", icon: <IconCalendarEvent className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#" },
    { title: "Our Team", icon: <IconUsers className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#" },
    { title: "Contact Us", icon: <IconPhone className="h-full w-full text-neutral-500 dark:text-neutral-300" />, href: "#" },
  ];

  // Data for the Next Section
  const actionWords = ["Learn", "Build", "Connect", "Lead"];
  const actionDescriptions = [
    "Explore beyond the classroom.\nTechnical sessions, workshops, discussions, and knowledge-sharing opportunities.",
    "Turn ideas into something real.\nHackathons, projects, coding activities, and practical experiences.",
    "Grow together.\nBuild connections with peers, seniors, alumni, industry professionals, and the wider IT community.",
    "Take ownership. Create impact.\nDevelop leadership, communication, teamwork, event-management, and organizational skills."
  ];

  return (
    <div className="relative w-full bg-black flex flex-col overflow-x-hidden">
      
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

      {/* PAGE 2 & EXTENSION: LiquidEther Background wrapper */}
      <div className="relative z-10 w-full min-h-[200vh] flex flex-col items-center justify-start pb-20 pt-10">
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <LiquidEther colors={['#5227FF', '#FF9FFC', '#B497CF']} mouseForce={20} cursorSize={100} isViscous={false} viscous={30} iterationsViscous={32} iterationsPoisson={32} resolution={0.5} isBounce={false} autoDemo={true} autoSpeed={0.5} autoIntensity={2.2} takeoverDuration={0.25} autoResumeDelay={3000} autoRampDuration={0.6} />
        </div>

        {/* The Macbook Foreground */}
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
        
        {/* NEW SECTION: Looping Words + MacOS Card */}
        {/* mt-[30vh] pushes it further down to give the Macbook space to vanish */}
        <div ref={contentRef} className="relative z-10 w-full min-h-screen flex items-center justify-center pointer-events-auto mt-[30vh] px-4 md:px-12">
            
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              
              {/* Left Side: Looping Words Animation */}
              <div className="w-full flex justify-center lg:justify-start">
                <LoopingWords
                  words={actionWords}
                  selectorColor="#FF9FFC" // Matches the ether fluid color
                  activeColor="white"
                  inactiveColor="rgba(255,255,255,0.3)"
                  duration={1.2}
                  interval={4} // Give the text time to type out!
                  onIndexChange={setActiveWordIndex} // Captures the current word index
                />
              </div>

              {/* Right Side: MacOS Code Card */}
              <div className="w-full flex justify-center lg:justify-end">
                
                <div className="w-full max-w-lg rounded-xl bg-[#1e1e2e]/90 backdrop-blur-md shadow-2xl border border-white/10 overflow-hidden">
                   {/* MacOS Header */}
                   <div className="flex items-center px-4 py-3 bg-[#181825] border-b border-white/5 space-x-2">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                      <div className="ml-4 text-xs font-mono text-gray-500">itsa_core/{actionWords[activeWordIndex].toLowerCase()}.js</div>
                   </div>
                   
                   {/* Editor Content */}
                   <div className="p-6 h-[280px] text-white/90 font-mono text-sm md:text-base leading-relaxed">
                      <div>
                        <span className="text-[#cba6f7]">const</span> <span className="text-[#89b4fa]">executeAction</span> <span className="text-[#89dceb]">=</span> <span className="text-[#cba6f7]">useCallback</span><span className="text-[#f9e2af]">(</span>() <span className="text-[#cba6f7]">=&gt;</span> {'{'}
                      </div>
                      
                      <div className="pl-4 mt-2">
                        <span className="text-[#a6e3a1]">/*</span>
                        <div className="pl-4 py-2 min-h-[100px] text-[#a6e3a1]/80 italic border-l-2 border-white/10 ml-2">
                            {/* We use a 'key' here so React unmounts and remounts the component to restart the typing animation every time the word changes! */}
                            <TextType 
                              key={activeWordIndex} 
                              text={[actionDescriptions[activeWordIndex]]} 
                              typingSpeed={25} 
                              showCursor={true} 
                              cursorCharacter="|" 
                              loop={false} 
                            />
                        </div>
                        <span className="text-[#a6e3a1]">*/</span>
                      </div>
                      
                      <div className="mt-2 text-white/50">
                        {'}'}, [<span className="text-[#f38ba8]">{actionWords[activeWordIndex].toLowerCase()}Mode</span>]<span className="text-[#f9e2af]">)</span>;
                      </div>
                   </div>
                </div>

              </div>
            </div>
        </div>

      </div>
    </div>
  );
}