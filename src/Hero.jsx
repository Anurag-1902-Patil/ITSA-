import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { Terminal } from "@/components/ui/terminal";
import Prism from "@/components/ui/Prism";
import TextType from "@/components/ui/TextType";
import LiquidEther from "@/components/ui/LiquidEther"; // <-- New background imported!

export default function Hero() {
  return (
    <div className="relative w-full bg-black flex flex-col">

      {/* PAGE 1: The Title Section (Prism Background) */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center">
        
        {/* We changed Prism from 'fixed' to 'absolute' so it stays on Page 1 */}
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

      {/* PAGE 2: The Macbook Section (LiquidEther Background) */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center pb-20 pt-10">
        
        {/* The Liquid Ether sits in the background of just this section */}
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
        <div className="relative z-10 w-full">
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
    </div>
  );
}