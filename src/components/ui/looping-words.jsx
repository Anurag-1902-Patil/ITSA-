"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";

export function LoopingWords({ 
    words = ["Design", "Develop", "Execute", "Succeed"], 
    className, 
    selectorColor = "white", 
    activeColor = "white", 
    inactiveColor = "rgba(255,255,255,0.4)", 
    duration = 1.2, 
    interval = 1.5,
    onIndexChange // <-- Added this to sync with our MacOS Card!
}) {
    const loopedWords = [...words, ...words, ...words];
    const listRef = useRef(null);
    const currentIndexRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(1); 
    
    const yPercent = useMotionValue(0);
    const yTransform = useTransform(yPercent, (v) => `${v}%`);
    const selectorWidth = useMotionValue(0);
    const selectorWidthSpring = useSpring(selectorWidth, { stiffness: 400, damping: 30 });

    // Send the active index up to the parent component
    useEffect(() => {
        if (onIndexChange) {
            onIndexChange(activeIndex % words.length);
        }
    }, [activeIndex, words.length, onIndexChange]);

    useEffect(() => {
        const wordList = listRef.current;
        if (!wordList) return;
        
        const totalItems = loopedWords.length;
        const wordHeight = 100 / totalItems;
        const wordCount = words.length;
        
        function updateEdgeWidth() {
            if (!wordList) return;
            const children = Array.from(wordList.children);
            const centerIndex = (currentIndexRef.current + 1) % children.length;
            const centerWord = children[centerIndex];
            if (!centerWord) return;
            const centerWordWidth = centerWord.getBoundingClientRect().width;
            const padding = centerWordWidth * 0.06;
            selectorWidth.set(centerWordWidth + padding);
        }
        
        function moveWords() {
            currentIndexRef.current++;
            const targetY = -wordHeight * currentIndexRef.current;
            updateEdgeWidth();
            setActiveIndex(currentIndexRef.current + 1);
            
            animate(yPercent, targetY, {
                duration,
                ease: [0.16, 1, 0.3, 1],
                onComplete: () => {
                    if (currentIndexRef.current >= wordCount * 2) {
                        requestAnimationFrame(() => {
                            currentIndexRef.current = currentIndexRef.current - wordCount;
                            yPercent.jump(-wordHeight * currentIndexRef.current);
                            setActiveIndex(currentIndexRef.current + 1);
                        });
                    }
                    scheduleNext();
                },
            });
        }
        
        let timeoutId;
        function scheduleNext() {
            timeoutId = setTimeout(moveWords, interval * 1000);
        }
        
        updateEdgeWidth();
        timeoutId = setTimeout(moveWords, interval * 1000);
        return () => clearTimeout(timeoutId);
    }, [duration, interval, loopedWords.length, words.length, selectorWidth, yPercent]); 
    
    return (
        <div className={cn("relative w-full h-[2.7em] px-[0.1em] text-[8vw] md:text-[5vw] leading-[0.9] font-bold select-none font-heading", className)}>
            <div className="relative w-full h-full overflow-hidden">
                <motion.ul ref={listRef} className="relative flex flex-col items-start md:items-center m-0 p-0 list-none" style={{ y: yTransform }}>
                    {loopedWords.map((word, i) => (
                        <li key={i} className="flex items-center justify-center text-center uppercase whitespace-nowrap transition-colors duration-500" style={{ color: i % words.length === activeIndex % words.length ? activeColor : inactiveColor }}>
                            <p className="m-0">{word}</p>
                        </li>
                    ))}
                </motion.ul>
            </div>
            
            <motion.div className="absolute top-1/2 left-0 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 h-[0.9em] pointer-events-none z-20" style={{ width: selectorWidthSpring, color: selectorColor }}>
                <div className="absolute top-0 left-0 w-[0.125em] h-[0.125em] border-t-[0.035em] border-l-[0.035em] border-current"/>
                <div className="absolute top-0 right-0 w-[0.125em] h-[0.125em] border-t-[0.035em] border-r-[0.035em] border-current"/>
                <div className="absolute bottom-0 left-0 w-[0.125em] h-[0.125em] border-b-[0.035em] border-l-[0.035em] border-current"/>
                <div className="absolute bottom-0 right-0 w-[0.125em] h-[0.125em] border-b-[0.035em] border-r-[0.035em] border-current"/>
            </motion.div>
        </div>
    );
}