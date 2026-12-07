"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { animate, stagger } from "animejs";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Calendar, Sparkles } from "lucide-react";
import Button from "./ui/button";
import { assetPath } from "../lib/asset";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isSequenceReady, setIsSequenceReady] = useState(false);

  const TOTAL_FRAMES = 240;
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const lastValidFrameRef = useRef<number>(0);

  // Framer Motion scroll tracking over the h-[360vh] container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Stage 1 (0% Scroll)
  const opacity1 = useTransform(scrollYProgress, [0.0, 0.14], [1, 0]);
  const y1 = useTransform(scrollYProgress, [0.0, 0.14], [0, -32]);
  const blur1 = useTransform(scrollYProgress, [0.0, 0.14], ["blur(0px)", "blur(10px)"]);

  // Stage 2 (30% Scroll)
  const opacity2 = useTransform(scrollYProgress, [0.18, 0.3, 0.44], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.18, 0.3, 0.44], [28, 0, -28]);
  const blur2 = useTransform(scrollYProgress, [0.18, 0.3, 0.44], ["blur(10px)", "blur(0px)", "blur(10px)"]);

  // Stage 3 (60% Scroll)
  const opacity3 = useTransform(scrollYProgress, [0.48, 0.6, 0.74], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.48, 0.6, 0.74], [28, 0, -28]);
  const blur3 = useTransform(scrollYProgress, [0.48, 0.6, 0.74], ["blur(10px)", "blur(0px)", "blur(10px)"]);

  // Stage 4 (90% Scroll)
  const opacity4 = useTransform(scrollYProgress, [0.78, 0.9, 1.0], [0, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.78, 0.9, 1.0], [28, 0, 0]);
  const blur4 = useTransform(scrollYProgress, [0.78, 0.9, 1.0], ["blur(10px)", "blur(0px)", "blur(0px)"]);

  const scrollPromptOpacity = useTransform(scrollYProgress, [0.0, 0.12], [1, 0]);
  const progressBarScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  // Anime.js initial hero entrance choreography
  useEffect(() => {
    animate(".hero-anim-item", {
      translateY: [26, 0],
      opacity: [0, 1],
      delay: stagger(95, { start: 120 }),
      duration: 850,
      ease: "outExpo",
    });
  }, []);

  // Non-blocking progressive frame preloading (keyframes first, then full 240)
  useEffect(() => {
    let mounted = true;
    let loadedCount = 0;

    const loadFrame = (index1Based: number, isFirst = false) => {
      const img = new Image();
      const frameIndex = String(index1Based).padStart(3, "0");
      img.src = assetPath(`/hero-sequence/ezgif-frame-${frameIndex}.jpg`);

      const onDone = () => {
        if (!mounted) return;
        loadedCount++;
        setLoadingProgress(Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100)));
        if (isFirst) {
          setIsSequenceReady(true);
        }
      };

      img.onload = onDone;
      img.onerror = onDone;
      imagesRef.current[index1Based - 1] = img;
    };

    // 1. Load frame 1 immediately for instant first paint
    loadFrame(1, true);

    // 2. Load every 8th keyframe immediately so early scrubbing is crisp
    const keyframeSet = new Set<number>([1]);
    for (let i = 8; i <= TOTAL_FRAMES; i += 8) {
      keyframeSet.add(i);
      loadFrame(i);
    }

    // 3. Stream remaining frames in gentle batches without blocking main thread
    const remaining: number[] = [];
    for (let i = 2; i <= TOTAL_FRAMES; i++) {
      if (!keyframeSet.has(i)) remaining.push(i);
    }

    let cursor = 0;
    const batchSize = 12;
    const timer = window.setInterval(() => {
      if (!mounted || cursor >= remaining.length) {
        window.clearInterval(timer);
        return;
      }
      const slice = remaining.slice(cursor, cursor + batchSize);
      slice.forEach((idx) => loadFrame(idx));
      cursor += batchSize;
    }, 60);

    return () => {
      mounted = false;
      window.clearInterval(timer);
      imagesRef.current.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
    };
  }, []);

  // Interactive 3D pointer perspective tilt on the hero stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(stage, {
        rotateY: nx * 2.2,
        rotateX: -ny * 1.6,
        duration: 0.7,
        ease: "power2.out",
        transformPerspective: 1400,
      });
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Canvas resizing + inertial LERP frame rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let animationFrameId: number;
    let targetFrame = 0;
    let currentFrame = 0;

    const findNearestLoadedImage = (targetIdx: number): HTMLImageElement | null => {
      const direct = imagesRef.current[targetIdx];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        lastValidFrameRef.current = targetIdx;
        return direct;
      }
      // Search nearby loaded frames so scrubbing never flickers blank
      for (let offset = 1; offset < 24; offset++) {
        const forward = imagesRef.current[Math.min(TOTAL_FRAMES - 1, targetIdx + offset)];
        if (forward && forward.complete && forward.naturalWidth > 0) return forward;
        const backward = imagesRef.current[Math.max(0, targetIdx - offset)];
        if (backward && backward.complete && backward.naturalWidth > 0) return backward;
      }
      return imagesRef.current[lastValidFrameRef.current] || null;
    };

    const renderLoop = () => {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const progress = scrollYProgress.get();
        targetFrame = progress * (TOTAL_FRAMES - 1);
        currentFrame += (targetFrame - currentFrame) * 0.1;

        const frameIndex = Math.min(Math.max(Math.round(currentFrame), 0), TOTAL_FRAMES - 1);
        const img = findNearestLoadedImage(frameIndex);

        if (img && img.complete && img.naturalWidth > 0) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const canvasWidth = canvas.width / dpr;
          const canvasHeight = canvas.height / dpr;

          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = canvasWidth / canvasHeight;

          let drawWidth = canvasWidth;
          let drawHeight = canvasHeight;
          let offsetX = 0;
          let offsetY = 0;

          // Full-bleed cover scaling on both desktop and mobile for zero letterboxing
          if (canvasRatio > imgRatio) {
            drawHeight = canvasWidth / imgRatio;
            offsetY = (canvasHeight - drawHeight) / 2;
          } else {
            drawWidth = canvasHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
          }

          ctx.clearRect(0, 0, canvasWidth, canvasHeight);
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isSequenceReady, scrollYProgress]);

  const handleScrollToNext = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={containerRef} className="relative h-[340vh] w-full bg-[#050C16]">
      {/* Sticky Canvas Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center z-10">
        {/* 3D Perspective Stage */}
        <div ref={stageRef} className="absolute inset-0 w-full h-full will-change-transform">
          <canvas
            ref={canvasRef}
            className="block pointer-events-none"
            style={{
              backgroundColor: "#050C16",
              filter: "brightness(0.62) contrast(1.06)",
            }}
          />
        </div>

        {/* Ambient Gradient Scrim + Radial Center Scrim for crisp 10:1 text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060E1A]/80 via-[#060E1A]/45 to-[#060E1A]/95 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,14,26,0.72)_0%,rgba(6,14,26,0.2)_55%,transparent_100%)] pointer-events-none" />

        {/* Vertical Scroll Progress Rail */}
        <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center space-y-2 pointer-events-none">
          <div className="w-[2px] h-24 bg-white/15 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleY: progressBarScaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-brand-teal to-brand-gold"
            />
          </div>
        </div>

        {/* Non-blocking subtle frame cache indicator */}
        {loadingProgress < 100 && (
          <div className="absolute bottom-6 right-6 z-30 hidden sm:flex items-center space-x-2.5 bg-brand-navy-dark/80 border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
            <span className="font-mono text-[11px] text-white/75">
              Cinema Reel {loadingProgress}%
            </span>
          </div>
        )}

        {/* Stage 1 (0% Scroll): Immediate Hero Presence with Actions */}
        <motion.div
          style={{ opacity: opacity1, y: y1, filter: blur1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto"
        >
          <h1 className="hero-anim-item font-serif font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-white tracking-[-0.025em] leading-[1.05] max-w-5xl drop-shadow-sm">
            Precision{" "}
            <span className="text-brand-gold">Smile</span>{" "}
            Architecture.
          </h1>

          <p className="hero-anim-item font-sans text-white/90 text-base sm:text-lg md:text-xl max-w-xl mt-5 leading-relaxed font-normal">
            Bespoke eMax veneers, Swiss guided implants, and anxiety-free clinical care led by Dr. Mansi Mehta in Vesu, Surat.
          </p>

          <div className="hero-anim-item flex flex-col sm:flex-row items-center gap-3.5 mt-9">
            <Button
              onClick={() => handleScrollToNext("booking")}
              variant="gold"
              size="lg"
              className="flex items-center space-x-2 shadow-premium-gold"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Consultation</span>
            </Button>
            <button
              type="button"
              onClick={() => handleScrollToNext("services")}
              className="font-sans text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md rounded-xl py-3.5 px-6 inline-flex items-center space-x-2 transition-colors"
            >
              <ArrowDown className="w-4 h-4 text-brand-teal" />
              <span>Explore Treatments</span>
            </button>
          </div>
        </motion.div>

        {/* Stage 2 (30% Scroll): Left Aligned Detail */}
        <motion.div
          style={{ opacity: opacity2, y: y2, filter: blur2 }}
          className="absolute left-6 md:left-24 right-6 top-1/2 -translate-y-1/2 flex flex-col items-start text-left max-w-xl pointer-events-none"
        >
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-white leading-[1.08] tracking-[-0.02em]">
            Engineered down to{" "}
            <span className="text-brand-gold">every micron.</span>
          </h2>
          <p className="font-sans text-white/90 text-base md:text-lg leading-relaxed mt-4 max-w-md">
            Custom 0.3mm eMax laminates and German CAD/CAM ceramics crafted to match your natural enamel translucency and facial symmetry.
          </p>
        </motion.div>

        {/* Stage 3 (60% Scroll): Right Aligned Detail */}
        <motion.div
          style={{ opacity: opacity3, y: y3, filter: blur3 }}
          className="absolute right-6 md:right-24 left-6 top-1/2 -translate-y-1/2 flex flex-col items-end text-right max-w-xl ml-auto pointer-events-none"
        >
          <h2 className="font-serif font-bold text-4xl md:text-6xl text-white leading-[1.08] tracking-[-0.02em]">
            Hospital-grade{" "}
            <span className="text-brand-teal">Class B</span>{" "}
            sterility.
          </h2>
          <p className="font-sans text-white/90 text-base md:text-lg leading-relaxed mt-4 max-w-md">
            From computer-guided keyhole implants to single-visit rotary root canals, every instrument is sealed in sterile indicator pouches.
          </p>
        </motion.div>

        {/* Stage 4 (90% Scroll): Centered CTA Reassembly */}
        <motion.div
          style={{ opacity: opacity4, y: y4, filter: blur4 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto"
        >
          <h2 className="font-serif font-bold text-4xl md:text-6xl lg:text-7xl text-white tracking-[-0.02em] leading-[1.06] max-w-4xl">
            Your New Smile{" "}
            <span className="text-brand-gold">Begins Here.</span>
          </h2>

          <p className="font-sans text-white/90 text-base md:text-lg max-w-xl mt-5 leading-relaxed">
            Visit Master Smiles Dental Art in Vesu, Surat for a predictive digital smile mockup.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-9">
            <Button
              onClick={() => handleScrollToNext("booking")}
              variant="gold"
              size="lg"
              className="flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Consultation</span>
            </Button>
            <button
              type="button"
              onClick={() => handleScrollToNext("services")}
              className="font-sans text-sm font-semibold text-white hover:text-brand-teal transition-colors tracking-wide py-3 px-6 inline-flex items-center space-x-2 group"
            >
              <span>Explore Treatments</span>
              <ArrowDown className="w-4 h-4 text-brand-gold transition-transform group-hover:translate-y-1" />
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: scrollPromptOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-white/60 uppercase">
            Scroll to discover
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <ArrowDown className="w-4 h-4 text-brand-gold" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
