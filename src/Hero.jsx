import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType"; // <-- Swapped to TextType

export default function Hero() {
  return (
    <div className="relative w-full bg-black flex flex-col">

      {/* 1. The Prism Background */}
      <div className="fixed inset-0 z-0 h-screen w-full pointer-events-none">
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

      {/* PAGE 1: Just the Typing Title (Subtitle removed) */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full text-center pointer-events-auto px-4">
          <TextType
            text={["WELCOME TO ITSA"]}
            typingSpeed={100}
            pauseDuration={2000}
            showCursor={true}
            cursorCharacter="_"
            loop={false} // Set to false so it types once and stays on screen
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white uppercase"
          />
        </div>
      </div>

      {/* PAGE 2: The Macbook */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center pb-20 pt-10">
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

    </div>
  );
}