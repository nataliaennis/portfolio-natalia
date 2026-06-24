import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Linkedin, 
  Phone, 
  Menu, 
  X, 
  ExternalLink, 
  Sparkles, 
  Globe, 
  Users, 
  Heart,
  ChevronRight,
  BookOpen,
  Award,
  Compass
} from "lucide-react";
import nataliaPortrait from "../assets/images/natalia.jpeg";
import acaiSanVideo from "../assets/videos/acai_san.mp4";
import nolaVideo from "../assets/videos/nola.mp4";
import scrapbookVideo from "../assets/videos/scrapbook.mp4";
import skinCodeVideo from "../assets/videos/skin_code.mp4";
import ProjectVideo from "./ProjectVideo";

type Direction = 1 | -1;

type SlideLayout = "split" | "centered" | "curved";

type Slide = {
  word: string;
  layout: SlideLayout;
  left: string;
  right: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  image: string;
  category: string;
  description: string;
  fontSize: string;
  letterSpacing: string;
};

const makeBubbleImage = (
  colorA: string,
  colorB: string,
  colorC: string,
  colorD: string,
) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900">
      <defs>
        <radialGradient id="g1" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stop-color="${colorA}" />
          <stop offset="45%" stop-color="${colorB}" />
          <stop offset="75%" stop-color="${colorC}" />
          <stop offset="100%" stop-color="${colorD}" />
        </radialGradient>
        <radialGradient id="g2" cx="70%" cy="70%" r="60%">
          <stop offset="0%" stop-color="${colorD}" stop-opacity="0.9" />
          <stop offset="60%" stop-color="${colorC}" stop-opacity="0.35" />
          <stop offset="100%" stop-color="${colorA}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="900" fill="url(#g1)" />
      <circle cx="650" cy="620" r="360" fill="url(#g2)" />
      <circle cx="260" cy="250" r="220" fill="${colorA}" opacity="0.18" />
      <circle cx="690" cy="220" r="180" fill="${colorB}" opacity="0.22" />
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const slides: Slide[] = [
  {
    word: "CREATE",
    layout: "split",
    left: "CRE",
    right: "ATE",
    backgroundColor: "oklch(0.67 0.22 250)",
    textColor: "oklch(0.98 0.02 90)",
    accentColor: "oklch(0.74 0.23 38)",
    image: makeBubbleImage("#2f1b8f", "#6335d8", "#b43fc0", "#ff4fb3"),
    category: "BRAND STRATEGY",
    description:
      "Shaping clear brand stories through strategy, creative direction, and photography.",
    fontSize: "clamp(6.5rem, 18vw, 18rem)",
    letterSpacing: "-0.02em",
  },
  {
    word: "CONNECT",
    layout: "centered",
    left: "",
    right: "",
    backgroundColor: "oklch(0.75 0.2 150)",
    textColor: "oklch(0.98 0.02 90)",
    accentColor: "oklch(0.68 0.25 345)",
    image: makeBubbleImage("#ff5cc8", "#ff9f1c", "#13d8ff", "#3b1b91"),
    category: "PEOPLE & STORIES",
    description:
      "Creating work that connects people, places, brands, and shared experiences.",
    fontSize: "clamp(6.5rem, 15vw, 15rem)",
    letterSpacing: "-0.01em",
  },
  {
    word: "CONTRIBUTE",
    layout: "curved",
    left: "",
    right: "",
    backgroundColor: "oklch(0.7 0.22 25)",
    textColor: "oklch(0.98 0.02 90)",
    accentColor: "oklch(0.68 0.18 185)",
    image: makeBubbleImage("#1ec8c8", "#2762c9", "#19205f", "#2b184f"),
    category: "COMMUNITY & IMPACT",
    description:
      "Sharing ideas, projects, and visual work that leave something meaningful behind.",
    fontSize: "clamp(4.2rem, 9.5vw, 10rem)",
    letterSpacing: "0.08em",
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LOCK_MS = 850;

const imageTransition = {
  duration: 0.9,
  ease: EASE,
};

const wordTransition = {
  duration: 0.9,
  ease: EASE,
};

const infoTransition = {
  duration: 0.5,
  delay: 0.2,
  ease: EASE,
};

const leftWordVariants: Variants = {
  enter: (dir: Direction) => ({
    y: dir === 1 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    y: "0%",
    opacity: 1,
  },
  exit: (dir: Direction) => ({
    y: dir === 1 ? "-100%" : "100%",
    opacity: 0,
  }),
};

const rightWordVariants: Variants = {
  enter: (dir: Direction) => ({
    y: dir === 1 ? "-100%" : "100%",
    opacity: 0,
  }),
  center: {
    y: "0%",
    opacity: 1,
  },
  exit: (dir: Direction) => ({
    y: dir === 1 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const imageVariants: Variants = {
  enter: (dir: Direction) => ({
    y: dir === 1 ? "120%" : "-120%",
    scale: 0.8,
    rotate: dir * 15,
    opacity: 0,
  }),
  center: {
    y: "0%",
    scale: 1,
    rotate: 0,
    opacity: 1,
  },
  exit: (dir: Direction) => ({
    y: dir === 1 ? "-120%" : "120%",
    scale: 0.8,
    rotate: dir * -15,
    opacity: 0,
  }),
};

const infoVariants: Variants = {
  enter: {
    y: 20,
    opacity: 0,
  },
  center: {
    y: 0,
    opacity: 1,
  },
  exit: {
    y: -20,
    opacity: 0,
  },
};

export default function PortfolioSlider() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<Direction>(1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<number | null>(null);

  const isLockedRef = useRef(false);
  const lockTimeoutRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const currentSlide = slides[index];

  const paginate = useCallback((nextDirection: Direction) => {
    if (isLockedRef.current) return;

    isLockedRef.current = true;
    setDir(nextDirection);

    setIndex((previousIndex) => {
      return (previousIndex + nextDirection + slides.length) % slides.length;
    });

    lockTimeoutRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
    }, LOCK_MS);
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex === index) return;
      if (isLockedRef.current) return;

      const nextDirection: Direction = targetIndex > index ? 1 : -1;

      isLockedRef.current = true;
      setDir(nextDirection);
      setIndex(targetIndex);

      lockTimeoutRef.current = window.setTimeout(() => {
        isLockedRef.current = false;
      }, LOCK_MS);
    },
    [index],
  );

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      // Only capture wheel event when scrolled near the very top of the page
      if (window.scrollY > 50) return;

      if (Math.abs(event.deltaY) < 15) return;

      if (event.deltaY > 0) {
        // Scrolling down
        if (index < slides.length - 1) {
          event.preventDefault();
          paginate(1);
        }
        // If on the last slide, let the event pass through to scroll down the page
      } else {
        // Scrolling up
        if (index > 0) {
          event.preventDefault();
          paginate(-1);
        }
        // If on slide 0, let it scroll normally
      }
    },
    [index, paginate],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (window.scrollY > 50) return;

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        paginate(1);
      }

      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        paginate(-1);
      }
    },
    [paginate],
  );

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartYRef.current === null) return;
    if (window.scrollY > 50) return;

    const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const deltaY = touchStartYRef.current - endY;

    if (Math.abs(deltaY) >= 40) {
      if (deltaY > 0) {
        if (index < slides.length - 1) {
          paginate(1);
        }
      } else {
        if (index > 0) {
          paginate(-1);
        }
      }
    }

    touchStartYRef.current = null;
  };

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleWheel, handleKeyDown]);

  useEffect(() => {
    // Keep dynamic color transition on body for smooth visual background sync
    document.body.style.backgroundColor = currentSlide.backgroundColor;
  }, [currentSlide.backgroundColor]);

  useEffect(() => {
    return () => {
      if (lockTimeoutRef.current !== null) {
        window.clearTimeout(lockTimeoutRef.current);
      }
    };
  }, []);

  // Sample articles data
  const articles = [
    {
      id: 1,
      title: "How Storytelling Creates Stronger Brands",
      date: "JUNE 2026",
      category: "BRAND STRATEGY",
      excerpt: "Why do some brands capture our hearts while others simply sell products? We explore the psychology of storytelling, narrative frameworks, and brand emotional core.",
      content: `
        <p class="mb-4">In a world flooded with noise and endless choices, products have become commodities. A brand's competitive edge no longer lies simply in utility or price—it lies in its story. Storytelling is not just a marketing tactic; it is a foundational framework for creating meaning, connection, and identity.</p>
        <p class="mb-4">Humans are neurologically wired for narratives. When we listen to a well-told story, our brains release oxytocin, the chemical associated with empathy and trust. A brand that successfully shapes a narrative becomes part of the consumer's own personal story.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">1. Defining Your Brand's Narrative Arc</h3>
        <p class="mb-4">Every great story has a protagonist, a conflict, and a resolution. In brand storytelling, your customer is the hero, not your company. Your brand acts as the guide (the mentor) who provides the tool (your product or service) that helps the hero overcome their conflict and achieve their goal.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">2. Cultivating Emotional Resonance</h3>
        <p class="mb-4">People do not buy what you do; they buy why you do it. By revealing the purpose behind your creations—the curiosity, the struggles, and the vision—you invite your audience to join you in a shared mission. Emotional resonance turns occasional consumers into active brand advocates.</p>
      `
    },
    {
      id: 2,
      title: "Why Culture Matters in Branding",
      date: "MAY 2026",
      category: "CREATIVE DIRECTION",
      excerpt: "Brands don't exist in a vacuum; they exist in culture. To be relevant, a brand must participate in, reflect, and contribute to the cultural conversations of today.",
      content: `
        <p class="mb-4">Brands are cultural products. The most successful brands in history do not just observe cultural trends; they actively shape them. Cultural strategy is the art of positioning a brand within the ongoing social conversation to establish relevance and profound impact.</p>
        <p class="mb-4">Today's consumers—particularly Gen Z and Millennials—expect brands to take meaningful stances, champion representation, and represent distinct cultural sub-tribes. If a brand ignores the cultural context, it becomes invisible.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">1. Moving Beyond Demographics</h3>
        <p class="mb-4">Traditional demographic profiling is dead. Instead, modern strategy focuses on cultural communities and shared belief networks. Understanding what these communities care about, how they communicate, and what they value is key to building authentic relationships.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">2. Active Participation Over Observation</h3>
        <p class="mb-4">Branding is no longer a one-way broadcast. It is a live dialogue. To build real cultural capital, brands must collaborate with creators, sponsor niche movements, and build physical and digital spaces where communities can thrive together.</p>
      `
    },
    {
      id: 3,
      title: "Create, Connect, Contribute: A Creative Philosophy",
      date: "APRIL 2026",
      category: "CREATIVE STRATEGY",
      excerpt: "A deep dive into my personal triad of brand building. How strategic creation, human connection, and meaningful contribution form the pillars of impactful branding.",
      content: `
        <p class="mb-4">Great branding requires a delicate balance of strategy, empathy, and social responsibility. My personal philosophy—Create, Connect, Contribute—is a blueprint designed to guide brands from concept to lasting global legacy.</p>
        <p class="mb-4">Each pillar is dependent on the others. Creation without connection is empty self-expression. Connection without contribution is transient engagement. True brand longevity lives at the intersection of all three.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">1. CREATE: The Visual & Conceptual Foundation</h3>
        <p class="mb-4">Creation is about uncovering core insights and translating them into pristine visual identities, narratives, and design choices. It is about craftsmanship, typography, and visual authenticity that immediately communicates values.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">2. CONNECT: The Empathetic Storytelling</h3>
        <p class="mb-4">Connection is the human bridge. It involves defining touchpoints, spatial experiences, and stories that touch the hearts of real people, turning passive audiences into collaborative partners.</p>
        <h3 class="text-xl font-bold font-anton mt-6 mb-3 text-white">3. CONTRIBUTE: Leaving a Meaningful Footprint</h3>
        <p class="mb-4">Brands have immense power to influence society and design the future. Contribution is about designing for social impact, sustainable footprints, and initiatives that leave the world slightly better than we found it.</p>
      `
    }
  ];

  // Projects data inspired by the Canva Portfolio
  const projects = [
    {
      id: "proj1",
      title: "Scrapbook Studio",
      categories: ["Brand Strategy", "Graphic Design", "Market Research"],
      description: "Created a small Branding Studio focused on handcrafted and human creativity. Carried out the market and competitor research, developed the studio's strategy and branding. “In an industry (& world) leaning toward automation, we choose to start offline and by hand.”",
      video: scrapbookVideo
    },
    {
      id: "proj2",
      title: "Skin Code",
      categories: ["Brand Strategy", "Advertising", "Market Research", "Graphic Design", "Product Design"],
      description: "Created a skincare brand based on simplicity, clarity and motion. Designed the branding, products and strategy. “Skin Code was made for people who live in motion, for those who don't hit pause to take care of themselves, because they shouldn't have to.”",
      video: skinCodeVideo
    },
    {
      id: "proj3",
      title: "New Orleans Jazz and Heritage Festival",
      categories: ["Brand Strategy", "Graphic Design", "Market Research"],
      description: "Rebranded a festival that celebrates culture, heritage and jazz to appeal to a younger audience while preserving its cultural essence. Researched the history and cultural meaning of the festival, built a bold cohesive visual system, used typography and color to express rhythm and movement, and created a vibrant, contemporary identity grounded in heritage.",
      video: nolaVideo
    },
    {
      id: "proj4",
      title: "Acai San",
      categories: ["Brand Strategy", "Graphic Design", "Market Research"],
      description: "Rebranding an existing acai corner in Madrid to strengthen its brand positioning in a saturated market. What if we could bring cities the warmth and energetic community of tropical living, all year long? A tropical-inspired healthy escape where people recharge, connect and share an active lifestyle.",
      video: acaiSanVideo
    }
  ];

  return (
    <div className="relative min-h-screen w-full scroll-smooth bg-transparent font-sans text-white selection:bg-white/20">
      
      {/* 1. GLOBAL FIXED HEADER */}
      <header
        className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-7 md:px-8 transition-colors duration-500 bg-black/10 backdrop-blur-xs md:bg-transparent md:backdrop-blur-none"
        style={{ color: currentSlide.accentColor }}
      >
        <div className="whitespace-nowrap font-['Anton'] text-[clamp(1.2rem,1.65vw,1.65rem)] leading-none tracking-[0.075em] hover:opacity-90 transition-opacity">
          <a href="#home">NATALIA ENNIS</a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-14 text-sm font-extrabold tracking-[0.18em] md:flex">
          <a href="#home" className="hover:opacity-60 transition-opacity">HOME</a>
          <a href="#about" className="hover:opacity-60 transition-opacity">ABOUT</a>
          <a href="#projects" className="hover:opacity-60 transition-opacity">PROJECTS</a>
          <a href="#blog" className="hover:opacity-60 transition-opacity">BLOG</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">CONTACT</a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="grid h-12 w-12 place-items-center rounded-full border border-current/20 bg-current/10 text-xl font-bold md:hidden hover:bg-current/20 transition-all active:scale-95 cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* MOBILE FULLSCREEN NAVIGATION */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/98 p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-['Anton'] text-xl tracking-[0.075em] text-white">NATALIA ENNIS</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/5 text-xl text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-8 text-center my-auto">
              {["HOME", "ABOUT", "PROJECTS", "BLOG", "CONTACT"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-['Anton'] text-4xl uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="text-center text-xs tracking-widest text-zinc-500 font-mono">
              CREATE · CONNECT · CONTRIBUTE
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. HERO / SLIDER SECTION */}
      <section
        id="home"
        className="relative h-screen w-full overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2">
          <AnimatePresence custom={dir} initial={false}>
            <motion.img
              key={`image-${index}`}
              src={currentSlide.image}
              alt={`${currentSlide.word} portfolio visual`}
              className="absolute inset-0 h-full w-full rounded-full object-cover will-change-transform"
              custom={dir}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={imageTransition}
            />
          </AnimatePresence>
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
          <AnimatePresence custom={dir} mode="popLayout" initial={false}>
            {currentSlide.layout === "split" && (
              <div key={`split-${index}`} className="flex h-full w-full items-center">
                <div className="relative flex-1 overflow-hidden py-12 text-right">
                  <motion.h1
                    key={`left-word-${index}`}
                    className="whitespace-nowrap font-['Anton'] uppercase leading-[0.82] pr-4 md:pr-14"
                    style={{
                      color: currentSlide.textColor,
                      fontSize: currentSlide.fontSize,
                      letterSpacing: currentSlide.letterSpacing,
                    }}
                    custom={dir}
                    variants={leftWordVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={wordTransition}
                  >
                    {currentSlide.left}
                  </motion.h1>
                </div>
                <div className="mx-auto h-[70vmin] w-[70vmin] flex-shrink-0" />
                <div className="relative flex-1 overflow-hidden py-12 text-left">
                  <motion.h1
                    key={`right-word-${index}`}
                    className="whitespace-nowrap font-['Anton'] uppercase leading-[0.82] pl-4 md:pl-14"
                    style={{
                      color: currentSlide.textColor,
                      fontSize: currentSlide.fontSize,
                      letterSpacing: currentSlide.letterSpacing,
                    }}
                    custom={dir}
                    variants={rightWordVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={wordTransition}
                  >
                    {currentSlide.right}
                  </motion.h1>
                </div>
              </div>
            )}

            {currentSlide.layout === "centered" && (
              <motion.h1
                key={`centered-word-${index}`}
                className="z-30 whitespace-nowrap font-['Anton'] uppercase leading-[0.82] will-change-transform"
                style={{
                  color: currentSlide.textColor,
                  fontSize: currentSlide.fontSize,
                  letterSpacing: currentSlide.letterSpacing,
                }}
                variants={infoVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={wordTransition}
              >
                {currentSlide.word}
              </motion.h1>
            )}

            {currentSlide.layout === "curved" && (
              <motion.div
                key={`curved-word-${index}`}
                className="z-30"
                variants={infoVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={wordTransition}
              >
                <svg
                  viewBox="0 0 700 500"
                  className="h-[95vmin] w-[95vmin]"
                  style={{ color: currentSlide.textColor, overflow: "visible" }}
                >
                  <defs>
                    <path id="curve-path" d="M 50,400 A 300,300 0 1,1 650,400" />
                  </defs>
                  <text
                    fill="currentColor"
                    className="font-['Anton'] uppercase"
                    style={{ fontSize: currentSlide.fontSize, letterSpacing: currentSlide.letterSpacing }}
                  >
                    <textPath href="#curve-path" startOffset="50%" textAnchor="middle">
                      {currentSlide.word}
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="absolute bottom-[5vh] left-[3.2vw] z-30 max-w-[430px]">
          <AnimatePresence custom={dir} initial={false}>
            <motion.div
              key={`info-${index}`}
              variants={infoVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={infoTransition}
            >
              <p
                className="mb-3 text-xs font-extrabold tracking-[0.32em] md:text-sm"
                style={{ color: currentSlide.textColor }}
              >
                {currentSlide.category}
              </p>

              <h2
                className="mb-4 font-['Anton'] text-[clamp(2rem,3vw,3rem)] uppercase leading-none tracking-[-0.02em]"
                style={{ color: currentSlide.textColor }}
              >
                {currentSlide.word}
              </h2>

              <p
                className="max-w-[390px] text-base font-semibold leading-7 md:text-lg"
                style={{ color: currentSlide.textColor }}
              >
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-[5vh] left-1/2 z-30 -translate-x-1/2 font-['Anton'] text-2xl tracking-[0.08em]">
          <span style={{ color: currentSlide.accentColor }}>
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="mx-3" style={{ color: currentSlide.textColor, opacity: 0.45 }}>
            /
          </span>

          <span style={{ color: currentSlide.textColor, opacity: 0.45 }}>
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="absolute right-8 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-4">
          {slides.map((slide, dotIndex) => {
            const isActive = dotIndex === index;

            return (
              <button
                key={slide.word}
                onClick={() => goToSlide(dotIndex)}
                className="h-2.5 w-2.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  backgroundColor: currentSlide.textColor,
                  opacity: isActive ? 1 : 0.35,
                  transform: isActive ? "scale(1.9)" : "scale(1)",
                }}
                aria-label={`Go to ${slide.word}`}
                aria-current={isActive ? "true" : "false"}
              />
            );
          })}
        </div>

        <div className="absolute bottom-[5vh] right-8 z-30 flex gap-4">
          <button
            onClick={() => paginate(-1)}
            className="grid h-14 w-14 place-items-center rounded-full border border-current/25 text-2xl font-bold transition-transform hover:scale-105 cursor-pointer"
            style={{ color: currentSlide.textColor }}
            aria-label="Previous slide"
          >
            ↑
          </button>

          <button
            onClick={() => paginate(1)}
            className="grid h-14 w-14 place-items-center rounded-full border border-current/25 text-2xl font-bold transition-transform hover:scale-105 cursor-pointer"
            style={{ color: currentSlide.textColor }}
            aria-label="Next slide"
          >
            ↓
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.25em] text-white/40 uppercase hidden md:block">
          Scroll Down to Explore
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section 
        id="about" 
        className="relative min-h-screen w-full bg-[#0c0a12] py-24 md:py-36 px-6 md:px-16 lg:px-24 flex flex-col justify-center border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left column: Portrait card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-center lg:items-start"
          >
            <div className="relative group w-full max-w-sm md:max-w-md lg:max-w-full aspect-square rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl transition-all duration-500 hover:border-white/20">
              <img 
                src={nataliaPortrait} 
                alt="Natalia Ennis Holtz" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            </div>
            
            <div className="mt-4 text-center lg:text-left font-mono text-[10px] md:text-xs tracking-[0.2em] text-zinc-400 uppercase">
              MEXICAN-AMERICAN BRAND STRATEGIST
            </div>
          </motion.div>

          {/* Right column: Bio & Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div>
              <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-500 uppercase block mb-2">FOUNDATION</span>
              <h2 className="font-['Anton'] text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-tight text-white uppercase mb-6">
                ABOUT ME
              </h2>
              <div className="h-1 w-20 bg-white/15 rounded-full mb-8" />
              
              <p className="text-base md:text-[1.15rem] font-light leading-relaxed text-zinc-300">
                Natalia Ennis Holtz is a <span className="text-white font-medium">Mexican-American</span> branding and creative strategy enthusiast driven by curiosity, storytelling, and culture. She is passionate about understanding how brands create meaning, shape experiences, and connect with people. With a background in business and branding, her work focuses on transforming insights into ideas, narratives, and strategies that are both thoughtful and impactful.
              </p>
            </div>

            {/* Curated Skills Category */}
            <div className="mt-4 border-t border-white/5 pt-8">
              <h3 className="font-mono text-xs font-bold tracking-[0.25em] text-white/50 uppercase mb-6 flex items-center gap-2">
                <Award className="h-4 w-4 text-purple-400" /> SKILLS & STRATEGIC EXPERTISE
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-['Anton'] text-sm tracking-wider text-zinc-300 uppercase">
                    <Compass className="h-3.5 w-3.5 text-pink-400" /> STRATEGY & POSITIONING
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Brand Strategy", "Narrative Architecture", "Cultural Analysis", "Positioning Strategy"].map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-zinc-400 font-medium tracking-wide">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-['Anton'] text-sm tracking-wider text-zinc-300 uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-teal-400" /> CREATIVE & VISION
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Creative Direction", "Visual Storytelling", "Experience Design", "Brand Systems"].map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-zinc-400 font-medium tracking-wide">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CREATE · CONNECT · CONTRIBUTE sub-section */}
        <div className="max-w-6xl mx-auto w-full mt-24 md:mt-36">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-['Anton'] text-2xl md:text-3xl tracking-[0.25em] text-center mb-16 text-white/80 uppercase"
          >
            CREATE · CONNECT · CONTRIBUTE
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Create Block */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 overflow-hidden flex flex-col justify-between min-h-[380px] hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Sphere visual */}
              <div className="absolute right-[-40px] top-[-40px] w-48 h-48 rounded-full pointer-events-none opacity-40 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700 blur-[2px]"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #2f1b8f 0%, #6335d8 45%, #b43fc0 75%, #ff4fb3 100%)",
                  boxShadow: "0 0 40px rgba(99, 53, 216, 0.4)"
                }}
              />
              <div className="relative z-10">
                <div className="text-white/40 font-mono text-xs mb-12 tracking-widest">01 / CONCEPT</div>
                <h4 className="font-['Anton'] text-4xl text-white tracking-wide mb-4">CREATE</h4>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Developing unique visual identities and positioning narratives that elevate brand value. Crafting authentic strategy, creative direction, and digital presence that connect deeply.
                </p>
              </div>
              <div className="flex items-center gap-2 text-white/50 group-hover:text-white transition-colors duration-300 font-mono text-xs tracking-widest">
                <Sparkles className="h-4 w-4 text-purple-400" /> VISUALS & SYSTEM
              </div>
            </motion.div>

            {/* Connect Block */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 overflow-hidden flex flex-col justify-between min-h-[380px] hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Sphere visual */}
              <div className="absolute right-[-40px] top-[-40px] w-48 h-48 rounded-full pointer-events-none opacity-40 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700 blur-[2px]"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #ff5cc8 0%, #ff9f1c 45%, #13d8ff 75%, #3b1b91 100%)",
                  boxShadow: "0 0 40px rgba(255, 92, 200, 0.4)"
                }}
              />
              <div className="relative z-10">
                <div className="text-white/40 font-mono text-xs mb-12 tracking-widest">02 / HUMANITY</div>
                <h4 className="font-['Anton'] text-4xl text-white tracking-wide mb-4">CONNECT</h4>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Forging deep human relationships and cultural relevance through storytelling and immersive events. Shaping emotional linkages between brands, places, and communities.
                </p>
              </div>
              <div className="flex items-center gap-2 text-white/50 group-hover:text-white transition-colors duration-300 font-mono text-xs tracking-widest">
                <Users className="h-4 w-4 text-pink-400" /> DIALOGUE & CULTURE
              </div>
            </motion.div>

            {/* Contribute Block */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 overflow-hidden flex flex-col justify-between min-h-[380px] hover:border-white/10 hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Sphere visual */}
              <div className="absolute right-[-40px] top-[-40px] w-48 h-48 rounded-full pointer-events-none opacity-40 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700 blur-[2px]"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #1ec8c8 0%, #2762c9 45%, #19205f 75%, #2b184f 100%)",
                  boxShadow: "0 0 40px rgba(30, 200, 200, 0.4)"
                }}
              />
              <div className="relative z-10">
                <div className="text-white/40 font-mono text-xs mb-12 tracking-widest">03 / SOCIAL</div>
                <h4 className="font-['Anton'] text-4xl text-white tracking-wide mb-4">CONTRIBUTE</h4>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Designing socially-conscious initiatives and community projects that leave a lasting, impactful visual and cultural legacy. Advancing positive spatial ideas.
                </p>
              </div>
              <div className="flex items-center gap-2 text-white/50 group-hover:text-white transition-colors duration-300 font-mono text-xs tracking-widest">
                <Heart className="h-4 w-4 text-teal-400" /> STRATEGIC LEGACY
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section 
        id="projects" 
        className="relative min-h-screen w-full bg-[#0a0810] py-24 md:py-36 px-6 md:px-16 lg:px-24 flex flex-col justify-center border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto w-full mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-[0.3em] text-[oklch(0.74_0.23_38)] uppercase block mb-3">CURATED PORTFOLIO</span>
            <h2 className="font-['Anton'] text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-white uppercase">
              FEATURED PROJECTS
            </h2>
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mt-4 font-light">
              A showcase of brand architecture, creative execution, and strategic positioning built to leave a lasting cultural footprint.
            </p>
          </motion.div>
        </div>

        {/* Large Project Showcases */}
        <div className="max-w-6xl mx-auto w-full flex flex-col gap-24 md:gap-36">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center group"
              >
                {/* Video container */}
                <div 
                  className={`lg:col-span-7 w-full aspect-video md:aspect-[16/10] rounded-[28px] overflow-hidden border border-white/5 bg-neutral-950 shadow-2xl relative group cursor-pointer ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ProjectVideo src={project.video} title={project.title} />
                  
                  {/* Subtle hover overlay border to pop the card */}
                  <div className="absolute inset-0 border border-white/0 group-hover:border-[oklch(0.74_0.23_38)]/40 rounded-[28px] transition-colors duration-500 pointer-events-none" />
                </div>

                {/* Project details */}
                <div 
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.categories.map((category) => (
                      <span 
                        key={category} 
                        className="text-[10px] md:text-xs font-semibold tracking-wider text-zinc-400 font-mono bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {category}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-['Anton'] text-2xl md:text-4xl tracking-wide text-white uppercase mb-4 leading-tight group-hover:text-zinc-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 font-light leading-relaxed mb-8 text-sm md:text-base">
                    {project.description}
                  </p>

                  <div>
                    <a
                      href="https://canva.link/0gj6ko1arp4tfow"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[oklch(0.74_0.23_38)] hover:text-white transition-colors duration-300 uppercase group/link"
                    >
                      EXPLORE CASE STUDY 
                      <ArrowUpRight className="h-4 w-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </a>
                    {/* Minimalist divider */}
                    <div className="h-px w-24 bg-[oklch(0.74_0.23_38)]/30 mt-2 group-hover/link:w-32 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. BLOG SECTION */}
      <section 
        id="blog" 
        className="relative min-h-screen w-full bg-[#08060c] py-24 md:py-36 px-6 md:px-16 lg:px-24 flex flex-col justify-center border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto w-full mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase block mb-3">PERSPECTIVES & ESSAYS</span>
            <h2 className="font-['Anton'] text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-tight text-white uppercase">
              CREATIVE STRATEGY JOURNAL
            </h2>
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mt-4 font-light">
              Reflections on branding, contemporary culture, and the art of shaping narratives.
            </p>
          </motion.div>
        </div>

        {/* Blog Cards Grid */}
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: EASE }}
              className="group bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[350px] transition-all duration-300 hover:bg-white/[0.02]"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 tracking-wider mb-6">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>

                <h3 className="font-['Anton'] text-xl md:text-2xl text-white tracking-wide leading-tight mb-4 group-hover:text-zinc-200 transition-colors">
                  {article.title}
                </h3>

                <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                  {article.excerpt}
                </p>
              </div>

              <button
                onClick={() => setActiveArticle(article.id)}
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-white/70 group-hover:text-white transition-colors uppercase cursor-pointer"
              >
                Read Article <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      <AnimatePresence>
        {activeArticle !== null && (() => {
          const article = articles.find((a) => a.id === activeArticle);
          if (!article) return null;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-6 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="bg-[#121016] border border-white/10 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl shadow-black/80"
              >
                {/* Header */}
                <div className="p-6 md:p-8 border-b border-white/5 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-2">
                      <span>{article.category}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-['Anton'] text-2xl md:text-3xl text-white tracking-wide">
                      {article.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 overflow-y-auto text-zinc-300 text-sm md:text-base leading-relaxed max-h-full font-light scrollbar-thin">
                  <div dangerouslySetInnerHTML={{ __html: article.content }} />
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/5 flex justify-end">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-6 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-bold tracking-widest uppercase rounded-full transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* 6. CONTACT SECTION */}
      <section 
        id="contact" 
        className="relative min-h-screen w-full bg-[#060408] py-24 md:py-36 px-6 md:px-16 lg:px-24 flex flex-col justify-center border-t border-white/5 overflow-hidden"
      >
        {/* Abstract floating mesh sphere background for contacting */}
        <div className="absolute left-[-100px] bottom-[-100px] w-80 h-80 rounded-full opacity-10 pointer-events-none blur-[60px]"
          style={{
            background: "radial-gradient(circle, #ff5cc8 0%, #13d8ff 100%)"
          }}
        />

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">
          
          {/* Details column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span className="text-xs font-bold tracking-[0.3em] text-zinc-500 uppercase block mb-3">GET IN TOUCH</span>
              <h2 className="font-['Anton'] text-[clamp(2.8rem,6vw,5.5rem)] leading-none tracking-tight text-white uppercase mb-8">
                LET'S WORK<br />TOGETHER
              </h2>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 mb-12 text-sm md:text-base font-bold font-mono tracking-widest text-zinc-300 uppercase">
                <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-pink-400" /> Brand Strategy</li>
                <li className="text-white/20">•</li>
                <li className="flex items-center gap-2"><Globe className="h-4 w-4 text-purple-400" /> Creative Strategy</li>
                <li className="text-white/20">•</li>
                <li className="flex items-center gap-2"><Users className="h-4 w-4 text-teal-400" /> Creative Direction</li>
              </ul>

              {/* Direct Link blocks */}
              <div className="flex flex-col gap-5 max-w-md">
                <a 
                  href="mailto:nataliaennis@student.ie.edu"
                  className="flex items-center justify-between p-5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-2xl transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">EMAIL ME</div>
                      <div className="text-white font-medium text-sm md:text-base">nataliaennis@student.ie.edu</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>

                <a 
                  href="https://www.linkedin.com/in/natalia-ennis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded-2xl transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">LINKEDIN</div>
                      <div className="text-white font-medium text-sm md:text-base">Natalia Ennis Holtz</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>

                <div className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">PHONE</div>
                      <div className="text-white font-medium text-sm md:text-base">+34 600 000 000</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 tracking-wider">AVAILABLE</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive contact action card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              className="bg-white/[0.01] border border-white/5 rounded-3xl p-8 md:p-10 relative overflow-hidden backdrop-blur-md"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              
              <h3 className="font-['Anton'] text-2xl text-white tracking-wide mb-6">SEND A DIRECT INQUIRY</h3>
              
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for your message, Natalia will get back to you shortly!"); }} className="flex flex-col gap-5 relative z-10">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your name" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-white/20 focus:bg-white/[0.05] outline-none transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-white/20 focus:bg-white/[0.05] outline-none transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 tracking-widest uppercase mb-2">Message</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="How can we collaborate?" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-white/20 focus:bg-white/[0.05] outline-none transition-all placeholder:text-zinc-600 resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-white text-black font-extrabold text-xs tracking-widest uppercase rounded-xl hover:bg-zinc-200 transition-all active:scale-98 cursor-pointer mt-2"
                >
                  SUBMIT INQUIRY
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-black py-16 px-6 md:px-16 border-t border-white/5 text-center relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="text-left">
            <h4 className="font-['Anton'] text-2xl text-white tracking-wider leading-none mb-2">NATALIA ENNIS HOLTZ</h4>
            <p className="text-xs font-mono text-zinc-500 tracking-[0.2em] uppercase">CREATE · CONNECT · CONTRIBUTE</p>
          </div>

          <nav className="flex items-center gap-8 font-mono text-xs tracking-widest text-zinc-400">
            <a href="#home" className="hover:text-white transition-colors">TOP</a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
            <span>•</span>
            <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
            <span>•</span>
            <a href="#blog" className="hover:text-white transition-colors">BLOG</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
          </nav>

          <div className="text-zinc-600 text-xs font-mono tracking-widest">
            © 2026 NATALIA ENNIS HOLTZ. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

    </div>
  );
}
