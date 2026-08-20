import React, { useState, useEffect, useRef } from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther";
import { FloatingDock } from "@/components/ui/floating-dock";
import { 
  IconHome, 
  IconCalendarEvent, 
  IconUsers, 
  IconPhone 
} from "@tabler/icons-react";

export default function Hero() {
  const [showNav, setShowNav] = useState(false);
  const contentRef = useRef(null);

  // Scroll listener to show navbar ONLY after Macbook section is fully gone
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const rect = contentRef.current.getBoundingClientRect();
        // Changed threshold from 0.8 to 0.15. 
        // It now waits until the "Next Section" is near the very top of your screen!
        if (rect.top <= window.innerHeight * 0.19) {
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

  // Define the 4 requested Navbar links
  const navLinks = [
    {
      title: "Home",
      icon: <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "#",
    },
    {
      title: "Our Events",
      icon: <IconCalendarEvent className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "#",
    },
    {
      title: "Our Team",
      icon: <IconUsers className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "#",
    },
    {
      title: "Contact Us",
      icon: <IconPhone className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
      href: "#",
    },
  ];

  return (
    <div className="relative w-full bg-black flex flex-col">
      
      {/* GLOBAL NAVBAR: Hidden at first, slides in when showNav is true */}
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
          <Prism
            animationType="rotate"
            timeScale={0.5}
            height={3.5}
            baseWidth={5.5}
            scale={3.6}
            hueShift={0}
            colorFrequency={1}
            noise={0}
            glow={1}
          />
        </div>

        {/* The Typing Title */}
        <div className="relative z-10 w-full text-center pointer-events-auto px-4">
          <TextType
            text={["WELCOME TO ITSA"]}
            typingSpeed={100}
            pauseDuration={2000}
            showCursor={true}
            cursorCharacter="_"
            loop={false}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white uppercase"
          />
        </div>
      </div>

      {/* PAGE 2 & EXTENSION: LiquidEther Background wrapper */}
      <div className="relative z-10 w-full min-h-[200vh] flex flex-col items-center justify-start pb-20 pt-10">
        
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B497CF']}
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

        {/* The Macbook Foreground */}
        <div className="relative z-10 w-full min-h-screen flex items-center justify-center">
          <MacbookScroll
            title={<span className="hidden"></span>}
            showGradient={false}
          >
            <div className="h-full w-full bg-black flex items-center justify-center p-4">
              <Terminal
                commands={[
                  "ssh guest@pvgcoet.edu",
                  "./start_itsa_core.sh",
                  "cat /etc/itsa/motto.txt",
                  "echo $SESSION_YEAR"
                ]}
                outputs={{
                  0: ["✔ Connected to PVG’s College of Engineering and Technology, Pune server."],
                  1: [
                    "Loading student modules...",
                    "Information Technology Students Association",
                    "(ITSA)"
                  ],
                  2: ["> 'By the students, for the students'"],
                  3: ["2026–27", "✔ System ready."]
                }}
                typingSpeed={45}
                delayBetweenCommands={1200}
              />
            </div>
          </MacbookScroll>
        </div>
        
        {/* FUTURE SECTIONS GO HERE - We attach the ref to track scrolling */}
        <div ref={contentRef} className="relative z-10 w-full h-screen flex items-center justify-center text-white pointer-events-auto mt-[80vh]">
            <h2 className="text-4xl font-bold tracking-widest uppercase border border-white/20 p-8 rounded-xl backdrop-blur-sm bg-black/30">
              Your Next Section Starts Here
            </h2>
        </div>

      </div>
    </div>
  );
}