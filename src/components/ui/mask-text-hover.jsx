"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const MaskTextHover = ({ 
    baseText, 
    revealText, 
    baseLayerClassName, 
    revealLayerClassName, 
    className, 
    maskSize = 400, 
    damping = 40, 
    stiffness = 400, 
    mass = 0.1, 
    maskColor, 
    backgroundColor, 
}) => {
    const containerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    
    const springConfig = { damping, stiffness, mass };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);
    
    const handleMouseMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };
    
    const size = useSpring(0, { damping, stiffness });
    useEffect(() => {
        size.set(isHovered ? maskSize : 0);
    }, [isHovered, size, maskSize]);
    
    const xOffset = useTransform([smoothX, size], ([x, s]) => x - s / 2);
    const yOffset = useTransform([smoothY, size], ([y, s]) => y - s / 2);
    const maskPosition = useMotionTemplate`${xOffset}px ${yOffset}px`;
    const maskSizeStyle = useMotionTemplate`${size}px ${size}px`;
    
    const renderText = (textRef) => {
        if (typeof textRef === 'string') {
            return <span className="block leading-tight">{textRef}</span>;
        }
        return textRef.map((line, i) => (
            <span key={i} className="block leading-tight" style={line.color ? { color: line.color } : {}}>
                {line.text}
            </span>
        ));
    };

    return (
        <div 
            className={cn("flex items-center justify-center overflow-hidden py-20 px-4", className)} 
            style={backgroundColor ? { backgroundColor } : undefined} 
            onMouseMove={handleMouseMove} 
            onMouseEnter={() => setIsHovered(true)} 
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Inner Wrapper: Removes padding conflict to guarantee pixel-perfect overlap */}
            <div ref={containerRef} className="relative flex items-center justify-center">
                
                {/* Base Layer (Bottom) */}
                <div className={cn("w-full h-full flex flex-col items-center justify-center text-center font-bold tracking-tight text-white/20 select-none", baseLayerClassName)}>
                    {renderText(baseText)}
                </div>

                {/* Revealed Layer (Top) */}
                <motion.div 
                    className="absolute inset-0 flex items-center justify-center pointer-events-none" 
                    style={{
                        WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'50\' fill=\'black\'/%3E%3C/svg%3E")',
                        maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'50\' fill=\'black\'/%3E%3C/svg%3E")',
                        WebkitMaskRepeat: 'no-repeat',
                        maskRepeat: 'no-repeat',
                        WebkitMaskSize: maskSizeStyle,
                        maskSize: maskSizeStyle,
                        WebkitMaskPosition: maskPosition,
                        maskPosition: maskPosition,
                    }}
                >
                    <div 
                        className={cn("w-full h-full flex flex-col items-center justify-center text-center font-bold tracking-tight text-white select-none", revealLayerClassName)} 
                        style={maskColor ? { backgroundColor: maskColor } : undefined}
                    >
                        {renderText(revealText)}
                    </div>
                </motion.div>
                
            </div>
        </div>
    );
};

export default MaskTextHover;