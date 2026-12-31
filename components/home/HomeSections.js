'use client';
import React, { useCallback, useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import AnimatedFadeIn from './AnimatedFadeIn';
import Link from 'next/link';
import { HeartPulse, Leaf, BookOpen, Globe, Accessibility, Building2, Briefcase, TriangleAlert, Bot, Database, Cloud, Cpu, TrendingUp, ShieldCheck, ArrowLeft, ArrowRight, FileText, Download, Eye, X, Sparkles, CheckCircle2, Headphones, Flame, ThumbsUp, Bookmark, ExternalLink } from 'lucide-react';

function TypewriterOnce({ text, typingSpeed = 75, delay = 500, className = "", style = {} }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (!isInView) return;

    let timer;
    if (currentText.length < text.length) {
      timer = setTimeout(() => {
        setCurrentText(text.substring(0, currentText.length + 1));
      }, currentText.length === 0 ? delay : typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, text, typingSpeed, delay, isInView]);

  return (
    <span ref={ref} className={className} style={style}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}



function TypewriterCycle({ words, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1500, className = "", style = {} }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    let timer;
    if (isDeleting) {
      if (currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      } else {
        timer = setTimeout(() => {
          setCurrentText(currentWord.substring(0, currentText.length - 1));
        }, deletingSpeed);
      }
    } else {
      if (currentText === currentWord) {
        timer = setTimeout(() => setIsDeleting(true), pauseTime);
      } else {
        timer = setTimeout(() => {
          setCurrentText(currentWord.substring(0, currentText.length + 1));
        }, typingSpeed);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className} style={style}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatedFadeIn>
          <div className="bg-white rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-100 p-8 md:p-12 lg:p-16">

            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">

              {/* Left Column */}
              <div className="lg:col-span-5 text-left">
                <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] font-extrabold text-[#0a192f] mb-6 tracking-tight drop-shadow-sm flex flex-col gap-2">
                  <span>Pi Bi Foundation</span>
                  <span>for</span>
                  <span className="text-transparent bg-clip-text text-3xl md:text-4xl lg:text-[2.75rem] whitespace-nowrap" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>
                    Open Intelligence
                  </span>
                </h2>
                <div className="text-xl md:text-2xl font-bold text-[#1f6fb2] h-8">
                  <TypewriterCycle words={['Learn', 'Contribute', 'Empower']} typingSpeed={100} deletingSpeed={50} pauseTime={1500} />
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 text-left">
                <div className="space-y-6 text-lg md:text-xl text-slate-600 leading-relaxed mb-10">
                  <p>
                    <strong className="text-[#0a192f] font-extrabold">Pi Bi Open Intelligence</strong> is a <strong className="text-[#2ec4b6] font-semibold">community-led initiative</strong> from{' '}
                    <a
                      href="https://www.pibitech.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#1f6fb2] underline underline-offset-[5px] decoration-2 decoration-[#1f6fb2] hover:decoration-[#0a192f] hover:text-[#0a192f] transition-all group"
                    >
                      <span>Pi Bi Technologies</span>
                      <ExternalLink className="w-4 h-4 text-[#1f6fb2] group-hover:text-[#0a192f] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
                    </a>{' '}
                    and <strong className="text-[#2ec4b6] font-semibold">Madurai AI Community</strong>, bringing people together to learn, explore and build with <strong className="text-[#2ec4b6] font-semibold">AI and emerging technologies</strong>.
                  </p>
                  <p>
                    We believe <strong className="text-[#2ec4b6] font-semibold">useful knowledge</strong> should be shared and technology should be <strong className="text-[#2ec4b6] font-semibold">open to everyone</strong>. Through community learning, open contributions and <strong className="text-[#2ec4b6] font-semibold">practical AI projects</strong>, we turn ideas into solutions that can be shared, built upon and put to use.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-8 border-t border-slate-100 flex flex-wrap gap-4">
                  <a href="#learn" className="px-6 py-2.5 text-white font-bold rounded-full shadow-sm hover:scale-105 transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Learn</a>
                  <a href="#contribute" className="px-6 py-2.5 text-white font-bold rounded-full shadow-sm hover:scale-105 transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Contribute</a>
                  <a href="#empower" className="px-6 py-2.5 text-white font-bold rounded-full shadow-sm hover:scale-105 transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Empower</a>
                  <a href="#apply" className="px-6 py-2.5 text-white font-bold rounded-full shadow-sm hover:scale-105 transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Apply AI for Humanity</a>
                </div>
              </div>

            </div>

          </div>
        </AnimatedFadeIn>
      </div>
    </section>
  );
}

export function LearnSection() {
  return (
    <section id="learn" className="py-24 px-4 md:px-8 bg-[#1f6fb2] text-white relative">
      <div className="max-w-[95%] xl:max-w-[90rem] mx-auto">
        <AnimatedFadeIn>
          <div className="relative bg-[#132338] rounded-[2rem] border border-[#1f6fb2]/20 overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[500px]">

            {/* Left Content */}
            <div className="relative z-10 w-full md:w-[60%] lg:w-[50%] p-10 md:p-16 flex flex-col justify-center bg-[#132338]">
              <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">Learn</h2>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-300">
                Learn AI. <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #1f6fb2, #2ec4b6)' }}>Explore What’s Next.</span>
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Through the Madurai AI Community, we explore AI and emerging technologies through practical sessions, discussions, demos and hands-on learning.
              </p>

              <Link href="/meetings" className="inline-block bg-[#1f6fb2] border border-[#1f6fb2]/50 text-white px-5 py-2.5 rounded-full font-medium mb-8 w-fit max-w-full text-sm shadow-sm leading-relaxed hover:scale-105 transition-transform cursor-pointer">
                With 65+ weeks of community learning
              </Link>


              <div className="flex flex-wrap gap-4">
                <Link href="/meetings" className="px-8 py-3.5 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_4px_15px_rgba(46,196,182,0.3)] border-0 whitespace-nowrap text-center" style={{ background: 'linear-gradient(to right, #1f6fb2, #2ec4b6)' }}>
                  Upcoming Sessions &rarr;
                </Link>
                <Link href="/meetings?tab=past" className="px-8 py-3.5 bg-slate-700/50 hover:bg-slate-600 text-white font-bold rounded-full transition-all hover:scale-105 border border-slate-600 whitespace-nowrap text-center">
                  Past Sessions &rarr;
                </Link>
              </div>
            </div>

            {/* Right Image with Diagonal Clip (Desktop) */}
            <div className="absolute top-0 right-0 w-[50%] lg:w-[55%] h-full z-0 hidden md:block overflow-hidden"
              style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)', WebkitClipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' }}>
              <img src="/lean.jpg" alt="Learn AI" className="w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#132338] via-[#132338]/40 to-transparent pointer-events-none"></div>
            </div>

            {/* Mobile Image */}
            <div className="w-full h-64 block md:hidden relative overflow-hidden">
              <img src="/lean.jpg" alt="Learn AI" className="w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132338] to-transparent pointer-events-none"></div>
            </div>

          </div>
        </AnimatedFadeIn>
      </div>
    </section>
  );
}

export function ContributeSection() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const isInteractingRef = useRef(false);
  const resumeTimeoutRef = useRef(null);
  const [isFinalTop10Published, setIsFinalTop10Published] = useState(false);

  useEffect(() => {
    fetch('/api/student-projects/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.isFinalTop10Published === 'boolean') {
          setIsFinalTop10Published(data.isFinalTop10Published);
        }
      })
      .catch(() => { });
  }, []);

  const areas = [
    { title: "AI Training Data", desc: "Datasets and evaluation resources that help AI learn better.", image: "/ai.jpeg" },
    { title: "SLM & AI Models", desc: "Small, efficient and domain-focused models for real applications.", image: "/slm.jpeg" },
    { title: "AI Assistants", desc: "Assistants that make knowledge and information easier to access.", image: "/ai ass.jpeg" },
    { title: "AI Copilots", desc: "AI that works alongside people to help with real tasks.", image: "/aico.jpeg" },
    { title: "Document Intelligence", desc: "Tools that turn documents and information into something useful.", image: "/doc.jpeg" },
    { title: "Workflow Bots & AI Agents", desc: "Agents and workflows that can understand tasks, use tools and get work done.", image: "/work.jpeg" },
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      const cardWidth = clientWidth * 0.85;
      const index = Math.round(scrollLeft / (cardWidth + 20));
      setActiveIndex(Math.min(Math.max(index, 0), areas.length - 1));
    }
  };

  const scrollToIndex = (index) => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.clientWidth * 0.85;
      scrollContainerRef.current.scrollTo({
        left: index * (cardWidth + 20),
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  const handleScroll = (direction) => {
    isInteractingRef.current = true;
    clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, 4500);

    const nextIndex = direction === 'left'
      ? (activeIndex === 0 ? areas.length - 1 : activeIndex - 1)
      : (activeIndex === areas.length - 1 ? 0 : activeIndex + 1);

    scrollToIndex(nextIndex);
  };

  // Automatic auto-scroll on mobile
  useEffect(() => {
    const timer = setInterval(() => {
      if (typeof window !== 'undefined' && window.innerWidth < 768 && !isInteractingRef.current && scrollContainerRef.current) {
        setActiveIndex((prev) => {
          const next = (prev + 1) % areas.length;
          const el = scrollContainerRef.current;
          if (el) {
            const cardWidth = el.clientWidth * 0.85;
            el.scrollTo({
              left: next * (cardWidth + 20),
              behavior: 'smooth',
            });
          }
          return next;
        });
      }
    }, 3500);

    return () => clearInterval(timer);
  }, [areas.length]);

  return (
    <section id="contribute" className="py-24 px-4 relative bg-white">

      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatedFadeIn className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-[#0a192f]">Contribute</h2>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-[#0a192f]">
            Take What <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>You Learn Further.</span>
          </h3>
          <p className="text-lg text-slate-600 font-medium max-w-3xl mx-auto leading-relaxed mb-8">
            The Madurai AI Community is where we learn, explore and experiment with AI. Pi Bi Open Intelligence is where those ideas can become something others can use, learn from and build upon.
          </p>

          {/* New Blinking Featured Student Button */}
          <div className="flex justify-center">
            <style>{`
              @keyframes studentSuperPulse {
                0%, 100% {
                  box-shadow: 0 0 20px rgba(46, 196, 182, 0.5), 0 0 35px rgba(56, 189, 248, 0.4);
                  border-color: rgba(56, 189, 248, 0.7);
                  transform: scale(1);
                }
                50% {
                  box-shadow: 0 0 35px rgba(46, 196, 182, 0.95), 0 0 65px rgba(56, 189, 248, 0.8), 0 0 90px rgba(34, 197, 94, 0.5);
                  border-color: #ffffff;
                  transform: scale(1.03);
                }
              }
              @keyframes studentGradShimmer {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              @keyframes liveBeaconWave1 {
                0% { transform: scale(0.6); opacity: 1; }
                70% { transform: scale(2.8); opacity: 0; }
                100% { transform: scale(3.2); opacity: 0; }
              }
              @keyframes liveBeaconWave2 {
                0% { transform: scale(0.6); opacity: 0.9; }
                70% { transform: scale(2.5); opacity: 0; }
                100% { transform: scale(3.0); opacity: 0; }
              }
              @keyframes liveCoreFlash {
                0%, 100% {
                  opacity: 1;
                  transform: scale(1.2);
                  box-shadow: 0 0 10px #4ade80, 0 0 22px #22c55e, 0 0 32px #06b6d4;
                }
                50% {
                  opacity: 0.2;
                  transform: scale(0.7);
                  box-shadow: 0 0 2px #22c55e;
                }
              }
              @keyframes badgeGlowPulse {
                0%, 100% {
                  opacity: 1;
                  transform: scale(1);
                  box-shadow: 0 0 10px rgba(255, 255, 255, 0.9);
                }
                50% {
                  opacity: 0.75;
                  transform: scale(0.94);
                  box-shadow: 0 0 2px rgba(255, 255, 255, 0.3);
                }
              }
              @keyframes registeredSuperPulse {
                0%, 100% {
                  box-shadow: 0 0 20px rgba(124, 58, 237, 0.55), 0 0 35px rgba(99, 102, 241, 0.45);
                  border-color: rgba(192, 132, 252, 0.75);
                  transform: scale(1);
                }
                50% {
                  box-shadow: 0 0 35px rgba(139, 92, 246, 0.95), 0 0 65px rgba(192, 132, 252, 0.8), 0 0 90px rgba(6, 182, 212, 0.5);
                  border-color: #ffffff;
                  transform: scale(1.03);
                }
              }
              @keyframes top10SuperPulse {
                0%, 100% {
                  box-shadow: 0 0 20px rgba(245, 158, 11, 0.5), 0 0 35px rgba(225, 29, 72, 0.4);
                  border-color: rgba(251, 191, 36, 0.7);
                  transform: scale(1);
                }
                50% {
                  box-shadow: 0 0 35px rgba(245, 158, 11, 0.95), 0 0 65px rgba(244, 63, 94, 0.8), 0 0 90px rgba(251, 191, 36, 0.5);
                  border-color: #ffffff;
                  transform: scale(1.03);
                }
              }
              @keyframes arrowNudgeAnim {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(5px); }
              }
            `}</style>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/students"
                className="inline-flex items-center gap-3.5 px-7 py-3.5 md:px-8 md:py-4 rounded-full text-white font-extrabold text-sm md:text-base transition-all duration-300 cursor-pointer shadow-lg hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(115deg, #1f6fb2 0%, #0ea5e9 30%, #2ec4b6 70%, #10b981 100%)',
                  backgroundSize: '200% 200%',
                  border: '1.5px solid rgba(56, 189, 248, 0.85)',
                  animation: 'studentSuperPulse 2s ease-in-out infinite, studentGradShimmer 4s ease infinite',
                }}
              >
                {/* Vibrant Live Blinking Radar Dot */}
                <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, flexShrink: 0 }}>
                  <span style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: '#4ade80', animation: 'liveBeaconWave1 1.6s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
                  <span style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: '#38bdf8', animation: 'liveBeaconWave2 1.6s cubic-bezier(0, 0, 0.2, 1) infinite 0.5s' }} />
                  <span style={{ position: 'relative', width: 10, height: 10, borderRadius: '50%', background: 'radial-gradient(circle, #ffffff 35%, #22c55e 80%)', animation: 'liveCoreFlash 1.2s ease-in-out infinite' }} />
                </span>

                <span className="tracking-tight text-white drop-shadow-sm">🎓 Student AI Innovation & Contributions</span>

                <span
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    padding: '2px 7px',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid rgba(255, 255, 255, 0.7)',
                    color: '#ffffff',
                    animation: 'badgeGlowPulse 1.4s infinite ease-in-out',
                    lineHeight: 1.2,
                  }}
                >
                  NEW
                </span>

                <span style={{ animation: 'arrowNudgeAnim 1.5s infinite ease-in-out', display: 'inline-block' }} className="text-lg leading-none font-bold">&rarr;</span>
              </Link>

              {/* Public Registered Student Projects Directory Button (Royal Indigo & Electric Violet Palette) */}
              <Link
                href="/registered-students"
                className="inline-flex items-center gap-3.5 px-7 py-3.5 md:px-8 md:py-4 rounded-full text-white font-extrabold text-sm md:text-base transition-all duration-300 cursor-pointer shadow-lg hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(115deg, #4f46e5 0%, #7c3aed 35%, #9333ea 70%, #06b6d4 100%)',
                  backgroundSize: '200% 200%',
                  border: '1.5px solid rgba(192, 132, 252, 0.9)',
                  animation: 'registeredSuperPulse 2s ease-in-out infinite, studentGradShimmer 4s ease infinite',
                }}
              >
                {/* Glowing Royal Purple / Electric Cyan Beacon */}
                <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, flexShrink: 0 }}>
                  <span style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: '#c084fc', animation: 'liveBeaconWave1 1.6s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
                  <span style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: '#38bdf8', animation: 'liveBeaconWave2 1.6s cubic-bezier(0, 0, 0.2, 1) infinite 0.5s' }} />
                  <span style={{ position: 'relative', width: 10, height: 10, borderRadius: '50%', background: 'radial-gradient(circle, #ffffff 35%, #8b5cf6 80%)', animation: 'liveCoreFlash 1.2s ease-in-out infinite' }} />
                </span>

                <span className="tracking-tight text-white drop-shadow-sm">👥 Registered Student Projects</span>

                <span
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    padding: '2px 7px',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid rgba(255, 255, 255, 0.7)',
                    color: '#ffffff',
                    animation: 'badgeGlowPulse 1.4s infinite ease-in-out',
                    lineHeight: 1.2,
                  }}
                >
                  LIVE DIRECTORY
                </span>

                <span style={{ animation: 'arrowNudgeAnim 1.5s infinite ease-in-out', display: 'inline-block' }} className="text-lg leading-none font-bold">&rarr;</span>
              </Link>

              {/* Public Top 10 Showcase Button (Only visible when isFinalTop10Published is ON in Admin!) */}
              {isFinalTop10Published && (
                <Link
                  href="/top-10"
                  className="inline-flex items-center gap-3.5 px-7 py-3.5 md:px-8 md:py-4 rounded-full text-white font-extrabold text-sm md:text-base transition-all duration-300 cursor-pointer shadow-lg hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(115deg, #f59e0b 0%, #ea580c 45%, #e11d48 100%)',
                    backgroundSize: '200% 200%',
                    border: '1.5px solid rgba(251, 191, 36, 0.9)',
                    animation: 'top10SuperPulse 2s ease-in-out infinite, studentGradShimmer 4s ease infinite',
                    boxShadow: '0 0 25px rgba(245, 158, 11, 0.6)',
                  }}
                >
                  <span className="tracking-tight text-white drop-shadow-sm">🏆 Top 10 Leaderboard</span>
                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 900,
                      letterSpacing: '0.06em',
                      padding: '2px 7px',
                      borderRadius: '9999px',
                      background: 'rgba(255, 255, 255, 0.25)',
                      backdropFilter: 'blur(4px)',
                      border: '1px solid rgba(255, 255, 255, 0.7)',
                      color: '#ffffff',
                      animation: 'badgeGlowPulse 1.4s infinite ease-in-out',
                      lineHeight: 1.2,
                    }}
                  >
                    VOTE NOW
                  </span>
                  <span style={{ animation: 'arrowNudgeAnim 1.5s infinite ease-in-out', display: 'inline-block' }} className="text-lg leading-none font-bold">&rarr;</span>
                </Link>
              )}
            </div>
          </div>
        </AnimatedFadeIn>

        {/* Mobile Horizontal Carousel with Side Navigation Arrows & Desktop Grid */}
        <div className="relative mb-16">
          {/* Mobile Left Navigation Arrow */}
          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label="Previous card"
            className="md:hidden absolute left-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e1e1e]/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-2xl z-30 transition-all active:scale-90 cursor-pointer hover:bg-black"
          >
            <ArrowLeft className="w-5 h-5 text-white stroke-[2.2]" />
          </button>

          {/* Mobile Right Navigation Arrow */}
          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label="Next card"
            className="md:hidden absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e1e1e]/90 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-2xl z-30 transition-all active:scale-90 cursor-pointer hover:bg-black"
          >
            <ArrowRight className="w-5 h-5 text-white stroke-[2.2]" />
          </button>

          {/* Scrollable Container on Mobile, Standard Grid on Desktop */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            onTouchStart={() => {
              isInteractingRef.current = true;
            }}
            onTouchEnd={() => {
              clearTimeout(resumeTimeoutRef.current);
              resumeTimeoutRef.current = setTimeout(() => {
                isInteractingRef.current = false;
              }, 4000);
            }}
            onMouseEnter={() => {
              isInteractingRef.current = true;
            }}
            onMouseLeave={() => {
              isInteractingRef.current = false;
            }}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible pb-4 pt-1 snap-x snap-mandatory scroll-smooth text-left [&::-webkit-scrollbar]:hidden"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {areas.map((area, idx) => (
              <div
                key={idx}
                className="w-[84vw] sm:w-[340px] md:w-auto shrink-0 md:shrink snap-center flex flex-col"
              >
                <div className="h-full bg-[#3d3d3d] border border-[#4d4d4d] rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-2 transition-all duration-300 group flex flex-col">
                  <div className="w-full h-52 overflow-hidden bg-[#2d2d2d]">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex-grow relative flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-xl font-bold text-transparent bg-clip-text mb-3 inline-block"
                        style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}
                      >
                        {area.title}
                      </h3>
                      <p className="text-slate-200 leading-relaxed text-sm">{area.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Pagination Indicator Dots */}
          <div className="flex md:hidden justify-center items-center gap-1.5 mt-4">
            {areas.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (scrollContainerRef.current) {
                    const cardWidth = scrollContainerRef.current.clientWidth * 0.85;
                    scrollContainerRef.current.scrollTo({
                      left: i * (cardWidth + 20),
                      behavior: 'smooth',
                    });
                  }
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-6 bg-[#1f6fb2]' : 'w-1.5 bg-slate-300'
                  }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <AnimatedFadeIn delay={0.6} className="bg-[#1f6fb2] border border-[#1f6fb2]/30 text-white rounded-[2rem] p-10 md:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Have an idea but not sure where it fits?</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto text-lg">Start with the community. We can explore it together.</p>
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Link href="/contribute" className="px-8 py-4 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_4px_15px_rgba(46,196,182,0.3)] border-0 whitespace-nowrap text-center" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>
                Contribute to Open Intelligence &rarr;
              </Link>
              <Link href="/contact-us" className="px-8 py-4 bg-transparent text-white font-bold rounded-full transition-all hover:bg-white/10 hover:scale-105 border border-white/50 whitespace-nowrap text-center">
                Share Your Contribution &rarr;
              </Link>
            </div>
          </div>
        </AnimatedFadeIn>
      </div>
    </section>
  );
}

export function ApplySection() {
  const problems = [
    { id: 'health', title: "Health & Wellbeing", desc: "Prevention, early screening, health assistance, elderly care and public-health intelligence.", icon: <HeartPulse className="w-8 h-8" /> },
    { id: 'agriculture', title: "Food & Agriculture", desc: "Crop health, water use, pest detection, farming assistance and food security.", icon: <Leaf className="w-8 h-8" /> },
    { id: 'learning', title: "Learning & Potential", desc: "AI tutors, personalized learning, skills and knowledge access.", icon: <BookOpen className="w-8 h-8" /> },
    { id: 'climate', title: "Climate & Resources", desc: "Floods, heat, drought, water, forests, waste and biodiversity.", icon: <Globe className="w-8 h-8" /> },
    { id: 'accessibility', title: "Accessibility & Inclusion", desc: "Language, speech, vision, sign language and assistive tech.", icon: <Accessibility className="w-8 h-8" /> },
    { id: 'communities', title: "Public Services", desc: "Citizen assistance, government services, documents, and local information.", icon: <Building2 className="w-8 h-8" /> },
    { id: 'livelihoods', title: "Work & Livelihoods", desc: "Jobs, skills, small businesses, entrepreneurship and economic opportunities.", icon: <Briefcase className="w-8 h-8" /> },
    { id: 'humanitarian', title: "Disaster & Humanitarian", desc: "Early warnings, emergency response, crisis communication and relief.", icon: <TriangleAlert className="w-8 h-8" /> }
  ];

  return (
    <section id="apply" className="py-24 px-4 bg-slate-50 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-400/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <AnimatedFadeIn>

            <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-slate-900">Apply</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-[#0a192f]">
              Apply AI to <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Problems That Matter.</span>
            </h3>

            <div className="space-y-6 mb-12">
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                AI should not only make technology smarter. It should help people live better, solve difficult problems and respond to challenges around us.
              </p>
            </div>

            <h4 className="text-xl md:text-2xl font-bold mb-8 text-[#0a192f]">
              Applied AI <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Usecases for Humanity</span>
            </h4>

          </AnimatedFadeIn>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((prob, idx) => (
            <AnimatedFadeIn key={idx} delay={idx * 0.1} className="h-full bg-[#3d3d3d] border border-[#4d4d4d] rounded-2xl shadow-sm overflow-hidden hover:shadow-xl hover:shadow-black/20 hover:-translate-y-2 transition-all duration-300 group cursor-pointer flex flex-col h-full">
              <Link href={`/problems#${prob.id}`} className="flex flex-col h-full">
                <div className="w-full h-48 overflow-hidden bg-[#2d2d2d]">
                  <img src={`/${(idx + 1) * 111}.jpeg`} alt={prob.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                </div>
                <div className="p-8 flex flex-col flex-grow relative">
                  <h3 className="text-xl font-bold text-transparent bg-clip-text mb-3 inline-block" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>{prob.title}</h3>
                  <p className="text-slate-200 leading-relaxed text-sm mt-auto">{prob.desc}</p>
                </div>
              </Link>
            </AnimatedFadeIn>
          ))}
        </div>

        {/* Action Buttons Below Grid */}
        <div className="mt-16 flex flex-wrap gap-4 justify-center">
          <Link href="/problems" className="px-8 py-4 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_8px_20px_rgba(46,196,182,0.3)] border-0 whitespace-nowrap text-center" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>
            Explore Problems We Can Solve &rarr;
          </Link>
          <Link href="/contact-us" className="px-8 py-4 bg-white text-slate-800 border-2 border-slate-200 font-bold rounded-full transition-all hover:border-[#2ec4b6] hover:text-[#1f6fb2] shadow-[0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_15px_rgba(0,0,0,0.1)] hover:-translate-y-1 whitespace-nowrap text-center">
            Propose an AI Use Case
          </Link>
        </div>
      </div>
    </section>
  );
}

const guideDetails = {
  cicd: { title: 'CI/CD for Data Engineering', pdfUrl: '/cicd.pdf', pdfName: 'CI-CD-Pipeline-for-Data-Engineering.pdf' },
  'rag-pipeline': { title: 'Real-Time RAG Data Pipeline', pdfUrl: '/rag-pipeline.pdf', pdfName: 'Real-Time-RAG-Data-Pipeline.pdf' },
  'gpu-scheduling': { title: 'GPU Scheduling for AI Infrastructure', pdfUrl: '/gpu-scheduling.pdf', pdfName: 'GPU-Scheduling-for-AI-Infrastructure.pdf' },
  'infra-cloud-article': { title: 'Infrastructure & Cloud', pdfUrl: '/gpu-scheduling-article.pdf', pdfName: 'GPU-Scheduling-Scaling-AI-Infrastructure.pdf', backLabel: 'Back to Articles' },
  cloud: {
    title: 'Cloud & AI Infrastructure',
    subtitle: 'GPU Clusters • Edge • Modern DevOps',
    icon: Cloud,
    intro: 'Design an AI platform around the latency, availability, and cost targets of each workload. Start by measuring inference with representative models and traffic before choosing hardware or scaling policies.',
    sections: [
      ['Schedule GPU workloads', 'Use dedicated Kubernetes node pools for GPU workloads. Set GPU resource requests explicitly, and separate latency-sensitive inference from batch jobs so they can scale independently.'],
      ['Improve inference latency', 'Measure queue time and model execution separately. Keep warm replicas for priority models, tune batching against the latency target, and place edge inference close to users when network delay dominates.'],
      ['Control operating costs', 'Track GPU utilization, cost per successful request, and idle capacity. Use interruptible capacity for retryable batch jobs and test rollouts with a small share of production traffic.'],
    ],
  },
  rag: {
    title: 'Enterprise RAG & AI Orchestration',
    subtitle: 'Retrieval • Guardrails • Scale',
    icon: Database,
    intro: 'Build retrieval-augmented generation around trusted sources, permission-aware search, and measurable answer quality. Keep retrieval, generation, and workflow steps independently observable.',
    sections: [
      ['Build a permission-aware index', 'Store source identifiers, document versions, and access rules with each chunk. Apply those rules during retrieval and update or remove indexed content when the original document changes.'],
      ['Evaluate retrieval and answers', 'Maintain a test set with expected sources and questions that should remain unanswered. Measure retrieval recall, citation accuracy, and whether the response stays within the evidence.'],
      ['Orchestrate with explicit limits', 'Set timeouts and retry limits for each step. Require approval before actions that modify external systems, and log which sources and tools contributed to each response.'],
    ],
  },
};

export function EmpowerSection() {
  const [activeTab, setActiveTab] = useState('article');
  const [activeGuide, setActiveGuide] = useState(null);
  const guideDialog = useRef(null);
  const openGuideDialog = useCallback(dialog => {
    guideDialog.current = dialog;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const selectedGuide = activeGuide ? guideDetails[activeGuide] : null;
  const GuideIcon = selectedGuide?.icon;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(142);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!activeGuide) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeGuide]);

  const topics = [
    { title: "AI & Machine Learning", desc: "Explore practical knowledge, research, tools and emerging developments across modern AI and machine learning.", icon: <img src="/11.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="AI logo" /> },
    { title: "Data Engineering", desc: "Discover resources on building reliable data systems, analytics platforms and data foundations for AI.", icon: <img src="/22.png" className="w-full h-full object-contain scale-90 grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Data logo" /> },
    { title: "Infrastructure & Cloud", desc: "Learn about AI infrastructure, cloud platforms, GPUs, edge computing and modern technology operations.", guideId: 'infra-cloud-article', icon: <img src="/33.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Cloud logo" /> },
    { title: "Digital Transformation", desc: "Explore how AI and emerging technologies are changing businesses, processes and customer experiences.", icon: <img src="/44.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Digital logo" /> },
    { title: "Product & Growth", desc: "Find practical insights on building AI products, product strategy, customer adoption and sustainable growth.", icon: <img src="/55.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Growth logo" /> },
    { title: "Security & Governance", desc: "Explore resources covering AI security, privacy, governance, compliance and responsible technology.", icon: <img src="/66.png" className="w-full h-full object-contain scale-90 grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Security logo" /> },
  ];

  const podcasts = [
    { title: "Data Engineering in DevOps: CI/CD & Pipelines", host: "PiBi Tech Talks", duration: "42 mins", desc: "Deep dive into orchestrating continuous integration and streaming data systems at scale.", tag: "Podcast Ep. 14" },
    { title: "Agentic AI & The Open Intelligence Mission", host: "Future Compute", duration: "38 mins", desc: "Exploring autonomous agents, developer tooling, and distributed machine learning systems.", tag: "Podcast Ep. 13" },
    { title: "Scaling Modern Cloud Infrastructure for ML", host: "Cloud Matrix", duration: "45 mins", desc: "Best practices in managing Kubernetes GPU clusters, inference latency, and distributed storage.", tag: "Podcast Ep. 12" },
  ];

  const trendingTopics = [
    { title: "Agentic AI Workflows", metric: "+185% interest", desc: "Autonomous multi-agent execution, tool-calling, and reasoning models shaping new developer paradigms." },
    { title: "Real-Time Streaming Pipelines", metric: "+140% interest", desc: "Next-generation ETL, Apache Flink, Iceberg and Lakehouse architectures replacing legacy batch jobs." },
    { title: "Edge AI & Small Language Models", metric: "+98% interest", desc: "Running quantized, highly-efficient models directly on client hardware and edge environments." },
  ];

  return (
    <section id="empower" className="py-24 px-4 text-white relative bg-[#1f6fb2]">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <AnimatedFadeIn className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">Empower</h2>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white/90">
            Find What You Need to Learn, Build and Grow.
          </h3>
          <p className="text-xl text-white/70 font-medium leading-relaxed mb-6">
            Open Intelligence is not only about building technology. It is also about making useful knowledge easier to find and easier to use.
          </p>
        </AnimatedFadeIn>

        {/* Filter Buttons */}
        <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-3 md:gap-4 mb-12 max-w-lg mx-auto md:max-w-none">
          {['article', 'guide', 'podcasts', 'trending topics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 md:px-8 py-3 rounded-full font-bold capitalize transition-all duration-300 border whitespace-nowrap text-sm md:text-base ${activeTab === tab
                ? 'bg-white text-[#1f6fb2] shadow-[0_4px_15px_rgba(255,255,255,0.3)] border-transparent md:scale-105'
                : 'bg-black/20 text-white border-white/20 hover:bg-black/40 hover:border-white/50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content based on activeTab */}

        {/* ── 1. ARTICLE TAB (Default Topics Grid) ──────────────── */}
        {activeTab === 'article' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {topics.map((topic, idx) => (
              <AnimatedFadeIn key={idx} delay={0.1 * idx} className="h-full bg-black/20 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] hover:bg-black/40 hover:border-[#2ec4b6]/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-500 group flex flex-col items-center text-center relative overflow-hidden cursor-pointer">
                {topic.guideId && (
                  <button
                    type="button"
                    aria-label={`Open ${topic.title}`}
                    onClick={() => setActiveGuide(topic.guideId)}
                    className="absolute inset-0 z-20 cursor-pointer rounded-[2rem] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  />
                )}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ec4b6]/0 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:bg-[#2ec4b6]/20 transition-all duration-700"></div>
                <div className="w-14 h-14 mx-auto flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 relative z-10">
                  <div className="w-full h-full drop-shadow-sm transition-colors duration-500">{topic.icon}</div>
                </div>
                <h4 className="font-bold text-xl mb-3 text-white relative z-10 transition-transform duration-300">{topic.title}</h4>
                <p className="text-white/80 text-sm leading-relaxed relative z-10 group-hover:text-white transition-colors duration-300 mt-auto">{topic.desc}</p>
              </AnimatedFadeIn>
            ))}
          </div>
        )}

        {/* ── 2. GUIDE TAB (Compact Cards with Guide Cover thumbnail) ───────── */}
        {activeTab === 'guide' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto gap-8 mb-16">
            {/* CARD 1: CI/CD for Data Engineering (Click to open full-screen view) */}
            <AnimatedFadeIn delay={0.05} className="h-full">
              <div
                className="h-full bg-black/20 backdrop-blur-md border border-white/20 hover:border-[#2ec4b6] p-7 rounded-[2rem] hover:bg-black/40 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-all duration-500 group flex flex-col text-left relative overflow-hidden cursor-pointer"
              >
                <button type="button" aria-label="Open CI/CD for Data Engineering" onClick={() => setActiveGuide('cicd')} className="absolute inset-0 z-10 cursor-pointer rounded-[2rem] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" />
                {/* Subtle Glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ec4b6]/10 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:bg-[#2ec4b6]/25 transition-all duration-700"></div>

                {/* Compact Thumbnail Container (Kutty-ah irukanum) */}
                <div className="w-full h-44 bg-slate-950/60 rounded-2xl overflow-hidden mb-5 flex items-center justify-center p-2.5 border border-white/10 group-hover:border-[#2ec4b6]/50 transition-all duration-300 shadow-inner relative">
                  <img
                    src="/guide-cover.jpg"
                    alt="CI/CD Pipeline for Data Engineering in DevOps"
                    className="h-full w-auto max-w-full object-contain rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2.5">
                    <span className="text-xs font-semibold text-white bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#2ec4b6]" /> Click to Open Full Guide
                    </span>
                  </div>
                </div>

                {/* Badge */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider rounded-full bg-[#2ec4b6]/20 text-[#2ec4b6] border border-[#2ec4b6]/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> E-Book & Guide
                  </span>
                  <span className="text-xs text-white/60 font-medium">OCT 2026</span>
                </div>

                <h4 className="font-extrabold text-xl mb-2 text-white group-hover:text-[#2ec4b6] transition-colors leading-snug">
                  CI/CD for Data Engineering
                </h4>
                <p className="text-xs text-[#2ec4b6] font-bold mb-3 tracking-wide">
                  Build | Automate | Stream | Deploy
                </p>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  From code validation to real-time streaming and RAG: a production-ready 25-step pipeline across four layers.
                </p>

                {/* CTA Footer */}
                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/70 font-semibold bg-white/10 px-2.5 py-1 rounded-full">
                    Free PDF Download
                  </span>
                  <span className="text-sm font-bold text-[#2ec4b6] flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                    Open Guide &rarr;
                  </span>
                </div>
              </div>
            </AnimatedFadeIn>

            {/* CARD 2: Real-Time RAG Data Pipeline (Click to open full-screen view) */}
            <AnimatedFadeIn delay={0.08} className="h-full">
              <div
                className="h-full bg-black/20 backdrop-blur-md border border-white/20 hover:border-[#2ec4b6] p-7 rounded-[2rem] hover:bg-black/40 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-all duration-500 group flex flex-col text-left relative overflow-hidden cursor-pointer"
              >
                <button type="button" aria-label="Open Real-Time RAG Data Pipeline" onClick={() => setActiveGuide('rag-pipeline')} className="absolute inset-0 z-10 cursor-pointer rounded-[2rem] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ec4b6]/10 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:bg-[#2ec4b6]/25 transition-all duration-700"></div>

                <div className="w-full h-44 bg-slate-950/60 rounded-2xl overflow-hidden mb-5 flex items-center justify-center p-2.5 border border-white/10 group-hover:border-[#2ec4b6]/50 transition-all duration-300 shadow-inner relative">
                  <img
                    src="/rag-guide-cover.jpg"
                    alt="Real-Time RAG Data Pipeline for Fresh, Grounded Answers"
                    className="h-full w-auto max-w-full object-contain rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2.5">
                    <span className="text-xs font-semibold text-white bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#2ec4b6]" /> Click to Open Full Guide
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider rounded-full bg-[#2ec4b6]/20 text-[#2ec4b6] border border-[#2ec4b6]/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> E-Book & Guide
                  </span>
                  <span className="text-xs text-white/60 font-medium">8 PAGES</span>
                </div>

                <h4 className="font-extrabold text-xl mb-2 text-white group-hover:text-[#2ec4b6] transition-colors leading-snug">
                  Real-Time RAG Data Pipeline
                </h4>
                <p className="text-xs text-[#2ec4b6] font-bold mb-3 tracking-wide">
                  Ingest | Process | Index | Retrieve
                </p>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  From streaming data to grounded answers: a production-ready 22-step pipeline with AWS mapping and checklist.
                </p>

                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/70 font-semibold bg-white/10 px-2.5 py-1 rounded-full">
                    Free PDF Download
                  </span>
                  <span className="text-sm font-bold text-[#2ec4b6] flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                    Open Guide &rarr;
                  </span>
                </div>
              </div>
            </AnimatedFadeIn>

            {/* CARD 3: GPU Scheduling for AI Infrastructure (Click to open full-screen view) */}
            <AnimatedFadeIn delay={0.11} className="h-full">
              <div
                className="h-full bg-black/20 backdrop-blur-md border border-white/20 hover:border-[#2ec4b6] p-7 rounded-[2rem] hover:bg-black/40 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-all duration-500 group flex flex-col text-left relative overflow-hidden cursor-pointer"
              >
                <button type="button" aria-label="Open GPU Scheduling for AI Infrastructure" onClick={() => setActiveGuide('gpu-scheduling')} className="absolute inset-0 z-10 cursor-pointer rounded-[2rem] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ec4b6]/10 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:bg-[#2ec4b6]/25 transition-all duration-700"></div>

                <div className="w-full h-44 bg-slate-950/60 rounded-2xl overflow-hidden mb-5 flex items-center justify-center p-2.5 border border-white/10 group-hover:border-[#2ec4b6]/50 transition-all duration-300 shadow-inner relative">
                  <img
                    src="/gpu-scheduling-cover.jpg"
                    alt="GPU Scheduling – The Hidden Challenge of Scaling AI Infrastructure"
                    className="h-full w-auto max-w-full object-contain rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2.5">
                    <span className="text-xs font-semibold text-white bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#2ec4b6]" /> Click to Open Full Guide
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider rounded-full bg-[#2ec4b6]/20 text-[#2ec4b6] border border-[#2ec4b6]/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> E-Book & Guide
                  </span>
                  <span className="text-xs text-white/60 font-medium">6 PAGES</span>
                </div>

                <h4 className="font-extrabold text-xl mb-2 text-white group-hover:text-[#2ec4b6] transition-colors leading-snug">
                  GPU Scheduling for AI Infrastructure
                </h4>
                <p className="text-xs text-[#2ec4b6] font-bold mb-3 tracking-wide">
                  AI Infra | Scheduling | Resource Utilization | Scale
                </p>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  A practical guide to allocating, monitoring and optimizing GPU resources across AI workloads with AWS mapping and checklist.
                </p>

                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/70 font-semibold bg-white/10 px-2.5 py-1 rounded-full">
                    Free PDF Download
                  </span>
                  <span className="text-sm font-bold text-[#2ec4b6] flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                    Open Guide &rarr;
                  </span>
                </div>
              </div>
            </AnimatedFadeIn>
          </div>
        )}

        {/* ── 3. PODCASTS TAB ───────────────────────────────────── */}
        {activeTab === 'podcasts' && (
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {podcasts.map((pod, idx) => (
              <AnimatedFadeIn key={idx} delay={0.1 * idx} className="h-full bg-black/20 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] hover:bg-black/40 hover:border-[#2ec4b6]/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-500 group flex flex-col text-left relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#2ec4b6]/20 text-[#2ec4b6] border border-[#2ec4b6]/30">
                    {pod.tag}
                  </span>
                  <span className="text-xs text-white/70 font-medium">{pod.duration}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mb-4 text-[#2ec4b6] group-hover:scale-110 transition-transform">
                  <Headphones className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xl mb-2 text-white group-hover:text-[#2ec4b6] transition-colors">{pod.title}</h4>
                <p className="text-xs text-[#2ec4b6] font-semibold mb-3">Host: {pod.host}</p>
                <p className="text-white/80 text-sm leading-relaxed mb-6 mt-auto">{pod.desc}</p>
                <Link href="/open-intelligence" className="mt-auto text-sm font-bold text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  Listen Episode &rarr;
                </Link>
              </AnimatedFadeIn>
            ))}
          </div>
        )}

        {/* ── 4. TRENDING TOPICS TAB ────────────────────────────── */}
        {activeTab === 'trending topics' && (
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {trendingTopics.map((trend, idx) => (
              <AnimatedFadeIn key={idx} delay={0.1 * idx} className="h-full bg-black/20 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] hover:bg-black/40 hover:border-[#2ec4b6]/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-500 group flex flex-col text-left relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#ff5e00]/20 text-[#ff8843] border border-[#ff5e00]/30 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" /> Trending Now
                  </span>
                  <span className="text-xs font-extrabold text-[#2ec4b6]">{trend.metric}</span>
                </div>
                <h4 className="font-bold text-xl mb-3 text-white group-hover:text-[#2ec4b6] transition-colors">{trend.title}</h4>
                <p className="text-white/80 text-sm leading-relaxed mb-6 mt-auto">{trend.desc}</p>
                <Link href="/open-intelligence" className="mt-auto text-sm font-bold text-white flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  Explore Topic &rarr;
                </Link>
              </AnimatedFadeIn>
            ))}
          </div>
        )}

        {/* Action Banner */}
        <AnimatedFadeIn delay={0.4}>
          <div className="relative rounded-3xl overflow-hidden p-10 md:p-12 text-center bg-black/30 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Exclusive Member Content</h3>
                <p className="text-white/90 text-lg max-w-2xl">
                  Selected technical resources and partner content are also available exclusively to Pi Bi Open Intelligence members.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <Link href="/open-intelligence" className="px-8 py-4 bg-white text-[#1f6fb2] font-bold rounded-full transition-all hover:scale-105 shadow-xl text-center">
                  Explore Resources &rarr;
                </Link>
                <Link href="/contact-us" className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-bold rounded-full transition-all hover:scale-105 border border-white text-center">
                  Become a Member &rarr;
                </Link>
              </div>
            </div>
          </div>
        </AnimatedFadeIn>

      </div>

      {selectedGuide && (
        <dialog
          ref={openGuideDialog}
          onClose={() => setActiveGuide(null)}
          aria-labelledby="guide-reader-title"
          className="fixed inset-0 m-0 max-w-none max-h-none bg-white text-slate-900 overflow-y-auto w-full h-full open:flex flex-col animate-in fade-in duration-200"
        >

          {/* ── Fixed Clean Top Navigation Bar ────────────────────────── */}
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3 md:gap-5">
              <button
                type="button"
                onClick={() => guideDialog.current?.close()}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-all hover:-translate-x-0.5 active:scale-95"
              >
                <ArrowLeft className="w-4 h-4 text-slate-700" />
                <span>{selectedGuide.backLabel || 'Back to Guides'}</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span>Open Intelligence</span>
                <span>/</span>
                <span className="text-[#0066cc]">{selectedGuide.title}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {selectedGuide.pdfUrl && <a
                href={selectedGuide.pdfUrl}
                download={selectedGuide.pdfName}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0066cc] hover:bg-[#0052a3] text-white font-bold text-xs rounded-lg shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD PDF</span>
              </a>}

              <button
                type="button"
                onClick={() => guideDialog.current?.close()}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 transition-colors"
                aria-label="Close"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* ── Main Scrollable Content Container ─────────────────────── */}
          <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-8 md:py-12 space-y-12 text-left">
          {GuideIcon ? (
            <div>
              <h1 id="guide-reader-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
                {selectedGuide.title}
              </h1>
              <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-start">
                <div className="md:col-span-5 w-full max-w-[320px] aspect-[4/3] rounded-2xl bg-slate-950 shadow-xl flex items-center justify-center">
                  <GuideIcon aria-hidden="true" className="w-20 h-20 text-[#2ec4b6]" />
                </div>
                <div className="md:col-span-7 space-y-7 text-slate-700 text-base md:text-lg leading-relaxed">
                  <p className="font-semibold text-[#0066cc]">{selectedGuide.subtitle}</p>
                  <p>{selectedGuide.intro}</p>
                  {selectedGuide.sections.map(([heading, body]) => (
                    <section key={heading} className="space-y-2">
                      <h2 className="text-xl font-bold text-slate-950">{heading}</h2>
                      <p>{body}</p>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          ) : activeGuide === 'rag-pipeline' ? (
          <>
            {/* ── TOP SECTION (Matching CI/CD Reader Layout) ──────────────── */}
            <div>
              <h1 id="guide-reader-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
                Real-Time RAG Data Pipeline for Fresh, Grounded Answers
              </h1>

              <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-start">
                {/* Left Column: Book Cover Thumbnail */}
                <div className="md:col-span-5 flex flex-col items-center sm:items-start">
                  <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950">
                    <img
                      src="/rag-guide-cover.jpg"
                      alt="Real-Time RAG Data Pipeline for Fresh, Grounded Answers"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    DATA ENGINEERING &nbsp;•&nbsp; PiBi Technologies
                  </div>
                </div>

                {/* Right Column: Social Actions, Summary & Download Button */}
                <div className="md:col-span-7 flex flex-col justify-start">
                  {/* Like & Bookmark Buttons */}
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => {
                        setLiked(!liked);
                        setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold border transition-all ${liked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#0066cc]' : ''}`} />
                      <span>LIKE</span>
                      <span className="text-slate-400 font-normal">({likeCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookmarked(!bookmarked)}
                      className={`p-2.5 rounded-lg border transition-all ${bookmarked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      title="Bookmark Guide"
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0066cc]' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors ml-auto"
                    >
                      {copied ? '✓ Link Copied!' : 'Share'}
                    </button>
                  </div>

                  {/* Excerpt paragraphs extracted directly from the PDF */}
                  <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                    <p>
                      AI assistants now answer questions about policies, prices, orders and records. That information changes all day. Many assistants use Retrieval-Augmented Generation (RAG), and their knowledge must keep up with every change.
                    </p>
                    <p>
                      With RAG, the application first searches a knowledge index built from your own data, and then asks a language model to write a reply from what it found. The answer is a <strong>real-time data pipeline</strong> that captures each change, processes only what changed, updates the index, and is monitored continuously.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base border-l-4 border-emerald-500 pl-4 py-1 bg-slate-50 rounded-r-lg">
                      <strong>A confident answer does not mean the answer is up to date.</strong> A normal data pipeline moves data from one place to another. A RAG pipeline has a second job: it must make sure what the assistant can find matches what is true at the source, usually within seconds or minutes.
                    </p>
                  </div>

                  {/* Free Download Label + Blue Download Button */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div>
                      <div className="text-xs text-slate-500 font-semibold mb-2">Free download</div>
                      <a
                        href="/rag-pipeline.pdf"
                        download="Real-Time-RAG-Data-Pipeline.pdf"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white font-extrabold text-sm rounded-lg shadow-md transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
                      >
                        <Download className="w-4 h-4" /> DOWNLOAD PDF
                      </a>
                    </div>

                    <div className="sm:self-end">
                      <a
                        href="/rag-pipeline.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-lg border border-slate-300 transition-all"
                      >
                        <FileText className="w-4 h-4" /> Read Online
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── BOTTOM SECTION (Full 8-Page PDF Breakdown) ──────────────── */}
            <div className="pt-10 border-t border-slate-200 space-y-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-3">
                  The Real-Time RAG Data Pipeline Guide includes:
                </h2>
                <p className="italic text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                  The 22 steps across every layer, explained in order. From streaming data to grounded answers: a production-ready pipeline that keeps knowledge fresh, respects access rules, and is continuously monitored.
                </p>

                {/* 4 Core Layers + RAG Application Breakdown */}
                <div className="space-y-6 text-base md:text-lg text-slate-700 leading-relaxed">
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">
                        Layer A · Data Ingestion — Real-Time Streaming (Steps 1–5):
                      </strong>{' '}
                      Captures live changes from Data Sources (databases via CDC, APIs, web/mobile events, documents) using Event Capture (CDC, webhooks, connectors). Events flow through a durable Streaming Layer (Kafka, Pulsar, or Kinesis), undergo Stream Processing (filter, transform, normalize, deduplicate), and pass schema validation as Raw/Processed Events.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">
                        Layer B · Data Processing & Enrichment (Steps 6–10):
                      </strong>{' '}
                      Converts PDFs, web pages, messages, and rows into clean standardized text (Data Normalization), attaches title, source link, owner, update time, and access permissions while masking sensitive PII (Data Enrichment), splits by heading/section with context (Chunking), generates vectors only for changed passages (Embedding Generation), and outputs Processed Chunks with stable IDs.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">
                        Layer C · Indexing & Storage — Real-Time Updates (Steps 11–13):
                      </strong>{' '}
                      Updates both the Vector Index (semantic similarity search) and Keyword Index (exact lexical search for product codes, error numbers, names) inside a Unified Knowledge Index with access control. Uses ordered Upsert / Update / Delete with tombstones so older versions are rejected and deleted content stops appearing immediately.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">
                        RAG Application — Read Path (Steps 14–16):
                      </strong>{' '}
                      Identifies who is asking, embeds the question with the same model, and retrieves permitted passages from the updated index (Step 14). The LLM generates a response strictly from retrieved passages as reference material (Step 15) and returns a Grounded Answer with source links and update times (Step 16).
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">
                        Layer D · Monitoring, Operations & Reliability (Steps 17–22):
                      </strong>{' '}
                      Tracks freshness lag and pipeline health (Observability), catches schema/data drift and empty text (Data Quality), retries failures and isolates bad events in a dead-letter queue (Error Handling), auto-scales workers (Scalability), maintains replicas and checkpoints (Reliability), and enforces retention/archival rules (Lifecycle Management).
                    </div>
                  </div>
                </div>
              </div>

              {/* Write Path vs Read Path + Keeping Index Correct */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">When a Running System Still Gets It Wrong</h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li><strong>Nightly index rebuild:</strong> A policy changes in the morning, but the old rule is quoted all day.</li>
                    <li><strong>Document deletion:</strong> The document is gone, but its passages keep appearing.</li>
                    <li><strong>Event ordering:</strong> An older change arrives late and overwrites newer information.</li>
                    <li><strong>Search permissions:</strong> A user may see content they are not allowed to see.</li>
                    <li><strong>Data processing:</strong> Empty or duplicate text lowers the quality of answers.</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Where Real-Time RAG Is Used</h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li><strong>Customer support:</strong> Policy edits reach the index shortly afterwards for consistent, cited replies.</li>
                    <li><strong>E-commerce shopping assistant:</strong> Fresh price and stock keep suggestions relevant.</li>
                    <li><strong>DevOps incident assistance:</strong> Alerts, deployments, and runbooks indexed live during incidents.</li>
                    <li><strong>Fraud review, Enterprise search, Logistics & Healthcare:</strong> Current, access-safe operational answers.</li>
                  </ul>
                </div>
              </div>

              {/* AWS Technology Mapping Grid */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-[#0066cc]" /> Example AWS Technology Mapping & Open-Source Options
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs md:text-sm">
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Change Capture</span>
                    <span className="font-semibold text-slate-800">AWS DMS • Debezium</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Event Streaming</span>
                    <span className="font-semibold text-slate-800">Amazon MSK / Kinesis • Kafka / Pulsar</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Stream Processing</span>
                    <span className="font-semibold text-slate-800">Managed Apache Flink • Flink / Spark</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Embeddings & LLM</span>
                    <span className="font-semibold text-slate-800">Amazon Bedrock • Self-hosted models</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Vector & Keyword Index</span>
                    <span className="font-semibold text-slate-800">Amazon OpenSearch Service • OpenSearch</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Monitoring</span>
                    <span className="font-semibold text-slate-800">Amazon CloudWatch • Prometheus & Grafana</span>
                  </div>
                </div>
              </div>

              {/* Production-Readiness Checklist */}
              <div className="p-6 md:p-8 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Production-Readiness Checklist
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Inserts, updates and deletes tested from source to answer</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Changes kept in order; older versions ignored</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Retries and replay do not create duplicates</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Dead-letter queue has an owner and alerts</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Permissions enforced during retrieval & access removal tested</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Sensitive data masked before embedding</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Freshness lag and cost have agreed limits</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Fixed test questions check quality & index can be rebuilt</span>
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-blue-200/70 text-xs sm:text-sm font-semibold text-slate-800">
                  Remember: capture every change. Index it safely. Retrieve with permission. Cite the source. Monitor freshness.
                </p>
              </div>

              {/* Bottom Download Card */}
              <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">Get the Complete 8-Page PDF Reference</h4>
                  <p className="text-slate-300 text-sm">Download the full architecture diagram, 22 steps, use cases, AWS mapping, and checklist.</p>
                </div>
                <a
                  href="/rag-pipeline.pdf"
                  download="Real-Time-RAG-Data-Pipeline.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 shrink-0"
                >
                  <Download className="w-4 h-4" /> DOWNLOAD PDF (FREE)
                </a>
              </div>
            </div>
          </>
          ) : activeGuide === 'infra-cloud-article' ? (
          <>
            {/* ── TOP SECTION (Matching Real-Time RAG Reader Layout) ──────── */}
            <div>
              <h1 id="guide-reader-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
                GPU Scheduling &mdash; The Hidden Challenge of Scaling AI Infrastructure
              </h1>

              <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-start">
                {/* Left Column: Book Cover Thumbnail */}
                <div className="md:col-span-5 flex flex-col items-center sm:items-start">
                  <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950">
                    <img
                      src="/gpu-scheduling-cover.jpg"
                      alt="GPU Scheduling — The Hidden Challenge of Scaling AI Infrastructure"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    INFRASTRUCTURE &amp; CLOUD &nbsp;•&nbsp; PiBi Technologies
                  </div>
                </div>

                {/* Right Column: Social Actions, Intro & Download Button */}
                <div className="md:col-span-7 flex flex-col justify-start">
                  {/* Like & Bookmark Buttons */}
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => {
                        setLiked(!liked);
                        setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold border transition-all ${liked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#0066cc]' : ''}`} />
                      <span>LIKE</span>
                      <span className="text-slate-400 font-normal">({likeCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookmarked(!bookmarked)}
                      className={`p-2.5 rounded-lg border transition-all ${bookmarked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      title="Bookmark Article"
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0066cc]' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors ml-auto"
                    >
                      {copied ? '✓ Link Copied!' : 'Share'}
                    </button>
                  </div>

                  {/* Intro paragraphs directly from uploaded document */}
                  <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                    <p className="font-semibold text-[#0066cc]">
                      How engineering teams allocate GPU resources efficiently across multiple AI workloads.
                    </p>
                    <p>
                      Imagine an organization running multiple AI applications. One team is training an LLM, another is deploying a RAG chatbot, and a third is running image-generation models. All these applications require GPU resources.
                    </p>
                    <p>
                      But what happens when every application requests GPU capacity at the same time? Some workloads may remain in a queue, while other GPUs sit underutilized. This is where <strong>GPU Scheduling</strong> becomes an important part of modern AI infrastructure.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base border-l-4 border-emerald-500 pl-4 py-1 bg-slate-50 rounded-r-lg">
                      <strong>What Exactly Is GPU Scheduling?</strong> GPU Scheduling is the process of allocating available GPU resources to AI and machine learning workloads based on their requirements, priority, and available capacity. Think of GPUs as a limited number of seats in a conference hall — every participant needs a seat, but not everyone requires the same amount of space or priority. A scheduler helps decide which workload gets access to which GPU and when.
                    </p>
                  </div>

                  {/* Free Download Label + Blue Download Button */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div>
                      <div className="text-xs text-slate-500 font-semibold mb-2">Free download</div>
                      <a
                        href="/gpu-scheduling-article.pdf"
                        download="GPU-Scheduling-Scaling-AI-Infrastructure.pdf"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white font-extrabold text-sm rounded-lg shadow-md transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
                      >
                        <Download className="w-4 h-4" /> DOWNLOAD PDF
                      </a>
                    </div>

                    <div className="sm:self-end">
                      <a
                        href="/gpu-scheduling-article.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-lg border border-slate-300 transition-all"
                      >
                        <FileText className="w-4 h-4" /> Read Online
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── BOTTOM SECTION (Complete Uploaded Document Content) ────── */}
            <div className="pt-10 border-t border-slate-200 space-y-10">
              {/* Why Is GPU Scheduling Important? */}
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-3">
                  Why Is GPU Scheduling Important?
                </h2>
                <p className="text-slate-700 text-base md:text-lg leading-relaxed mb-5">
                  Unlike traditional CPU-based workloads, AI workloads can require expensive and limited GPU resources. Without proper scheduling, organizations may face:
                </p>
                <div className="grid sm:grid-cols-2 gap-3 text-base text-slate-700">
                  {[
                    'Underutilized GPUs',
                    'Higher infrastructure costs',
                    'Longer model training queues',
                    'Slow AI inference responses',
                    'Resource contention between teams',
                    'Difficulty scaling AI applications',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="text-emerald-500 text-xl font-black shrink-0 leading-none mt-0.5">&bull;</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 text-sm md:text-base mt-4">
                  Effective GPU scheduling helps organizations use their available infrastructure more efficiently.
                </p>
              </div>

              {/* How Does GPU Scheduling Work? */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-xl md:text-2xl font-black text-slate-950 mb-3">
                  How Does GPU Scheduling Work?
                </h3>
                <p className="text-slate-700 text-base leading-relaxed mb-5">
                  Consider an AI platform with eight available GPUs. Three different workloads are submitted:
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm mb-5">
                  <table className="w-full text-left border-collapse text-sm md:text-base">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                        <th className="py-3 px-4 font-bold">AI workload</th>
                        <th className="py-3 px-4 font-bold">GPU requirement</th>
                        <th className="py-3 px-4 font-bold">Priority</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      <tr>
                        <td className="py-3 px-4 font-semibold text-slate-900">Customer AI chatbot</td>
                        <td className="py-3 px-4">2 GPUs</td>
                        <td className="py-3 px-4"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">High</span></td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-semibold text-slate-900">LLM training</td>
                        <td className="py-3 px-4">4 GPUs</td>
                        <td className="py-3 px-4"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-[#0066cc]">Medium</span></td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-semibold text-slate-900">Batch image processing</td>
                        <td className="py-3 px-4">2 GPUs</td>
                        <td className="py-3 px-4"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700">Low</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="space-y-2 text-sm md:text-base text-slate-700 leading-relaxed">
                  <p>The scheduler evaluates available resources, workload requirements, and priority before allocating GPUs.</p>
                  <p>When a workload finishes, its allocated resources become available for other workloads.</p>
                  <p>This process becomes more complex as the number of AI applications increases.</p>
                </div>
              </div>

              {/* Key GPU Scheduling Strategies */}
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-6">
                  Key GPU Scheduling Strategies
                </h2>
                <div className="space-y-5 text-base md:text-lg text-slate-700 leading-relaxed">
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">&bull;</span>
                    <div>
                      <strong className="text-slate-900 font-bold">1. Priority-Based Scheduling:</strong>{' '}
                      Critical workloads receive higher scheduling priority. For example, a customer-facing AI chatbot may need priority over a background model-training job.
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">&bull;</span>
                    <div>
                      <strong className="text-slate-900 font-bold">2. GPU Sharing:</strong>{' '}
                      Multiple workloads share GPU resources where the hardware and serving framework support it. This can improve utilization for smaller AI workloads.
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">&bull;</span>
                    <div>
                      <strong className="text-slate-900 font-bold">3. GPU Partitioning:</strong>{' '}
                      Technologies such as NVIDIA Multi-Instance GPU (MIG) can divide supported GPUs into isolated hardware instances. This allows multiple suitable workloads to use the same physical GPU.
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">&bull;</span>
                    <div>
                      <strong className="text-slate-900 font-bold">4. Queue-Based Scheduling:</strong>{' '}
                      AI workloads wait in a queue until sufficient resources become available. This is particularly useful for model training and batch-processing jobs.
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">&bull;</span>
                    <div>
                      <strong className="text-slate-900 font-bold">5. Distributed GPU Scheduling:</strong>{' '}
                      Large AI models may require multiple GPUs across several machines. The scheduler must consider resource availability, network topology, and workload requirements when placing these jobs.
                    </div>
                  </div>
                </div>
              </div>

              {/* Technologies Used in GPU Scheduling */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
                <h3 className="text-xl md:text-2xl font-black text-slate-950 flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-[#0066cc]" /> Technologies Used in GPU Scheduling
                </h3>
                <div className="grid md:grid-cols-3 gap-5 text-sm">
                  <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <h4 className="font-bold text-slate-900 mb-3 text-base">Infrastructure &amp; orchestration</h4>
                    <ul className="space-y-2 text-slate-700">
                      <li><strong>Kubernetes</strong> &mdash; Container and workload orchestration.</li>
                      <li><strong>NVIDIA GPU Operator</strong> &mdash; GPU infrastructure management.</li>
                      <li><strong>Kueue</strong> &mdash; Kubernetes-native workload queuing.</li>
                      <li><strong>Volcano</strong> &mdash; Batch and AI workload scheduling.</li>
                      <li><strong>Slurm</strong> &mdash; High-performance computing job scheduling.</li>
                    </ul>
                  </div>
                  <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <h4 className="font-bold text-slate-900 mb-3 text-base">AWS ecosystem</h4>
                    <ul className="space-y-2 text-slate-700">
                      <li><strong>Amazon EC2 GPU Instances</strong> &mdash; GPU-powered compute.</li>
                      <li><strong>Amazon EKS</strong> &mdash; Container orchestration.</li>
                      <li><strong>Amazon SageMaker AI</strong> &mdash; Managed model training and inference.</li>
                    </ul>
                  </div>
                  <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <h4 className="font-bold text-slate-900 mb-3 text-base">Monitoring &amp; observability</h4>
                    <ul className="space-y-2 text-slate-700">
                      <li>NVIDIA DCGM Exporter</li>
                      <li>Prometheus</li>
                      <li>Grafana</li>
                      <li>Amazon CloudWatch</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* What Should We Monitor? */}
              <div className="p-6 md:p-8 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> What Should We Monitor?
                </h3>
                <p className="text-sm text-slate-700 mb-4">
                  GPU infrastructure requires more than traditional CPU and memory monitoring. Engineering teams should track:
                </p>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  {[
                    'GPU utilization',
                    'GPU memory consumption',
                    'GPU temperature and power usage',
                    'Workload queue waiting time',
                    'Model inference latency',
                    'Cost per GPU workload',
                    'GPU allocation efficiency',
                  ].map((metric) => (
                    <div key={metric} className="flex items-center gap-2.5">
                      <span className="text-emerald-600 font-bold text-base">✓</span>
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 pt-3 border-t border-blue-200/70 text-xs sm:text-sm text-slate-700">
                  These metrics help identify whether expensive GPU resources are being used effectively.
                </p>
              </div>

              {/* DevOps/MLOps & FinOps */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">Where Do DevOps and MLOps Engineers Fit In?</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    DevOps engineers manage GPU infrastructure, container environments, resource allocation, and monitoring.
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    MLOps engineers optimize model workloads, training jobs, inference performance, and resource requirements.
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Together, they help organizations balance AI performance, infrastructure availability, and operational costs.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">GPU Scheduling and FinOps</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    GPU scheduling is also an important part of AI FinOps. Imagine an organization paying for multiple GPUs while only a small portion of their capacity is being used.
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    By improving workload placement, resource sharing, and scheduling policies, teams can reduce unnecessary infrastructure spending.
                  </p>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    The goal is not always to purchase more GPUs. Sometimes, the better solution is to use existing GPUs more efficiently.
                  </p>
                </div>
              </div>

              {/* Final Thoughts */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xl font-black text-slate-950">Final Thoughts</h3>
                <p className="text-slate-700 text-base leading-relaxed">
                  As AI workloads continue to grow, GPU availability and resource management are becoming major infrastructure challenges.
                </p>
                <p className="text-slate-700 text-base leading-relaxed">
                  Building AI platforms is no longer just about deploying models. It is also about understanding how to allocate, monitor, and optimize the resources that power those models.
                </p>
                <p className="text-slate-900 font-semibold text-base leading-relaxed">
                  The future of AI infrastructure is not just about having more GPUs. It&apos;s about using every GPU more intelligently.
                </p>
              </div>

              {/* Bottom Download Card */}
              <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">Get the Complete PDF Article</h4>
                  <p className="text-slate-300 text-sm">Download the full GPU Scheduling article with workload table, strategies, technologies, and FinOps insights.</p>
                </div>
                <a
                  href="/gpu-scheduling-article.pdf"
                  download="GPU-Scheduling-Scaling-AI-Infrastructure.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 shrink-0"
                >
                  <Download className="w-4 h-4" /> DOWNLOAD PDF (FREE)
                </a>
              </div>
            </div>
          </>
          ) : activeGuide === 'gpu-scheduling' ? (
          <>
            {/* ── TOP SECTION (Matching CI/CD & RAG Reader Layout) ────────── */}
            <div>
              <h1 id="guide-reader-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
                GPU Scheduling – The Hidden Challenge of Scaling AI Infrastructure
              </h1>

              <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-start">
                {/* Left Column: Book Cover Thumbnail */}
                <div className="md:col-span-5 flex flex-col items-center sm:items-start">
                  <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950">
                    <img
                      src="/gpu-scheduling-cover.jpg"
                      alt="GPU Scheduling – The Hidden Challenge of Scaling AI Infrastructure"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    DEVOPS / MLOPS / FINOPS &nbsp;•&nbsp; PiBi Technologies
                  </div>
                </div>

                {/* Right Column: Social Actions, Summary & Download Button */}
                <div className="md:col-span-7 flex flex-col justify-start">
                  {/* Like & Bookmark Buttons */}
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => {
                        setLiked(!liked);
                        setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold border transition-all ${liked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#0066cc]' : ''}`} />
                      <span>LIKE</span>
                      <span className="text-slate-400 font-normal">({likeCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookmarked(!bookmarked)}
                      className={`p-2.5 rounded-lg border transition-all ${bookmarked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      title="Bookmark Guide"
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0066cc]' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors ml-auto"
                    >
                      {copied ? '✓ Link Copied!' : 'Share'}
                    </button>
                  </div>

                  {/* Excerpt paragraphs extracted directly from the PDF */}
                  <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                    <p>
                      A chatbot, an LLM training job and a batch image pipeline may all compete for limited GPU capacity. Even when enough GPUs exist in total, memory, topology and workload placement can prevent a job from starting.
                    </p>
                    <p>
                      A scheduler places workloads on available resources according to requests, priority and policy. Queues, quotas and capacity planning help teams balance <strong>responsiveness, fairness and cost</strong>.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base border-l-4 border-emerald-500 pl-4 py-1 bg-slate-50 rounded-r-lg">
                      <strong>Three outcomes:</strong> Isolation between competing workloads, predictable service performance, and efficient use of paid GPU capacity.
                    </p>
                  </div>

                  {/* Free Download Label + Blue Download Button */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div>
                      <div className="text-xs text-slate-500 font-semibold mb-2">Free download</div>
                      <a
                        href="/gpu-scheduling.pdf"
                        download="GPU-Scheduling-for-AI-Infrastructure.pdf"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white font-extrabold text-sm rounded-lg shadow-md transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
                      >
                        <Download className="w-4 h-4" /> DOWNLOAD PDF
                      </a>
                    </div>

                    <div className="sm:self-end">
                      <a
                        href="/gpu-scheduling.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-lg border border-slate-300 transition-all"
                      >
                        <FileText className="w-4 h-4" /> Read Online
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── BOTTOM SECTION (Full 6-Page PDF Breakdown) ──────────────── */}
            <div className="pt-10 border-t border-slate-200 space-y-10">
              {/* Example Workload Plan (Page 2) */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3">
                  Example Workload Plan
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-5">
                  These are illustrative requests, not hardware sizing recommendations.
                </p>
                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-emerald-600 block text-xs uppercase font-extrabold mb-1">2 GPUs</span>
                    <span className="font-bold text-slate-900 block">Customer chatbot</span>
                    <span className="text-slate-600 text-xs">Latency-sensitive</span>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-[#0066cc] block text-xs uppercase font-extrabold mb-1">4 GPUs</span>
                    <span className="font-bold text-slate-900 block">LLM training</span>
                    <span className="text-slate-600 text-xs">Long-running</span>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-indigo-600 block text-xs uppercase font-extrabold mb-1">2 GPUs</span>
                    <span className="font-bold text-slate-900 block">Batch image processing</span>
                    <span className="text-slate-600 text-xs">Deadline-based</span>
                  </div>
                </div>
              </div>

              {/* Practical Guide Overview + Step 1 & Step 2 */}
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-3">
                  The GPU Scheduling for AI Infrastructure Guide includes:
                </h2>
                <p className="italic text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                  A practical guide to allocating, monitoring and optimizing GPU resources across AI workloads — workload planning, reference architecture, AWS and open-source mapping, and a production-readiness checklist.
                </p>

                {/* Step 1: Scheduling strategies (Page 3) */}
                <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Step 1</span>
                  Scheduling Strategies
                </h3>
                <div className="space-y-5 text-base md:text-lg text-slate-700 leading-relaxed mb-10">
                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">01 Priority-based scheduling:</strong>{' '}
                      Prioritize latency-sensitive inference over flexible batch work. Define quotas and starvation prevention. Priority does not create capacity.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">02 GPU sharing:</strong>{' '}
                      Share suitable GPUs only when workloads and the runtime support it. Measure contention and latency before expanding sharing.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">03 GPU partitioning:</strong>{' '}
                      NVIDIA MIG can create hardware-isolated instances on supported GPUs. Match partition sizes to model memory and compute needs.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">04 Queue-based scheduling:</strong>{' '}
                      Queue batch jobs until sufficient resources are available. Set deadlines, concurrency limits and fair-sharing policies.
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                    <div>
                      <strong className="text-slate-900 font-bold">05 Distributed scheduling:</strong>{' '}
                      For multi-GPU jobs, consider placement, interconnects, memory and the need to allocate multiple resources together.
                    </div>
                  </div>
                </div>

                {/* Step 2: Build the workflow (Page 4) */}
                <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Step 2</span>
                  Build the Workflow
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    ['1. Profile the workload', 'Measure GPU memory, compute, concurrency, duration and latency requirements using representative inputs.'],
                    ['2. Define requests and policies', 'Set resource requests, priorities, team quotas and queue rules. Plan checkpointing before allowing training preemption.'],
                    ['3. Configure scheduling', 'On Kubernetes, use GPU Operator for supported GPU components and evaluate Kueue or Volcano for queued workloads.'],
                    ['4. Run a controlled trial', 'Submit inference and batch jobs together. Observe placement, waiting time and whether latency targets are met.'],
                    ['5. Tune and review', 'Adjust requests and policies using observed demand. Add capacity only when existing capacity cannot meet requirements.'],
                  ].map(([title, body]) => (
                    <div key={title} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-2 text-base">{title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: Reference architecture (Page 5) */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Step 3</span>
                  Reference Architecture
                </h3>

                {/* Visual Flow Matching Page 5 Diagram */}
                <div className="space-y-3 max-w-3xl">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-slate-900 text-white px-4 py-3.5 shadow-sm">
                      <div className="font-bold text-sm">Inference</div>
                      <div className="text-xs text-slate-300 mt-0.5">Low latency</div>
                    </div>
                    <div className="rounded-xl bg-slate-900 text-white px-4 py-3.5 shadow-sm">
                      <div className="font-bold text-sm">Training</div>
                      <div className="text-xs text-slate-300 mt-0.5">Multi-GPU</div>
                    </div>
                    <div className="rounded-xl bg-slate-900 text-white px-4 py-3.5 shadow-sm">
                      <div className="font-bold text-sm">Batch</div>
                      <div className="text-xs text-slate-300 mt-0.5">Deadline-based</div>
                    </div>
                  </div>
                  <div className="text-center text-emerald-600 font-black text-lg leading-none">&darr;</div>
                  <div className="rounded-xl bg-slate-900 text-white px-5 py-3.5 shadow-sm">
                    <div className="font-bold text-sm">Queue + scheduling policy</div>
                    <div className="text-xs text-slate-300 mt-0.5">Priority / quotas / placement / available capacity</div>
                  </div>
                  <div className="text-center text-emerald-600 font-black text-lg leading-none">&darr;</div>
                  <div className="rounded-xl bg-slate-900 text-white px-5 py-3.5 shadow-sm">
                    <div className="font-bold text-sm">GPU compute pool</div>
                    <div className="text-xs text-slate-300 mt-0.5">Supported GPU nodes / optional sharing or partitioning</div>
                  </div>
                  <div className="text-center text-emerald-600 font-black text-lg leading-none">&darr;</div>
                  <div className="rounded-xl bg-slate-900 text-white px-5 py-3.5 shadow-sm">
                    <div className="font-bold text-sm">Observability + feedback</div>
                    <div className="text-xs text-slate-300 mt-0.5">GPU metrics / queue time / inference latency / cost</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1.5">How to read this architecture</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Workloads enter a queue, scheduling policies select eligible work, and available GPU nodes run it. Monitoring informs future capacity and policy decisions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1.5">Control plane vs runtime</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Scheduling determines placement and admission. Runtime monitoring shows whether the workload actually meets performance targets. Both are needed.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 4: Technology Mapping & Monitor/Optimize (Page 6) */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-[#0066cc]" /> Step 4 · AWS & Open-Source Technology Mapping
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs md:text-sm">
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">AWS Compute</span>
                    <span className="font-semibold text-slate-800">EC2 GPU instances & EKS</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Managed AI</span>
                    <span className="font-semibold text-slate-800">Amazon SageMaker AI</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">GPU Runtime</span>
                    <span className="font-semibold text-slate-800">NVIDIA GPU Operator</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Queued Scheduling</span>
                    <span className="font-semibold text-slate-800">Kueue or Volcano</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Telemetry</span>
                    <span className="font-semibold text-slate-800">DCGM Exporter</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Observability</span>
                    <span className="font-semibold text-slate-800">Prometheus & Grafana</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1.5">Monitor and optimize</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Track GPU utilization, memory usage, queue time, inference latency, job completion time and cost per workload. Compare cost and service targets before changing capacity.
                  </p>
                </div>
              </div>

              {/* Production-Readiness Checklist (Page 6) */}
              <div className="p-6 md:p-8 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Production-Readiness Checklist
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Workload requirements and priorities are documented.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Quotas and queue policies prevent resource monopolization.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>GPU sharing or partitioning is validated on supported hardware.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Latency and queue-time targets are monitored.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Training jobs have a recovery or checkpoint strategy.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Capacity and cost per workload are reviewed regularly.</span>
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-blue-200/70 text-xs sm:text-sm font-semibold text-slate-800">
                  Remember: allocate the right resources to the right workload at the right time.
                </p>
              </div>

              {/* Bottom Download Card */}
              <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">Get the Complete 6-Page PDF Reference</h4>
                  <p className="text-slate-300 text-sm">Download the full practical guide, scheduling strategies, reference architecture, technology mapping, and checklist.</p>
                </div>
                <a
                  href="/gpu-scheduling.pdf"
                  download="GPU-Scheduling-for-AI-Infrastructure.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 shrink-0"
                >
                  <Download className="w-4 h-4" /> DOWNLOAD PDF (FREE)
                </a>
              </div>
            </div>
          </>
          ) : (
          <>

            {/* ── TOP SECTION (Matching Image 2) ────────────────────────── */}
            <div>
              <h1 id="guide-reader-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 mb-8 tracking-tight leading-tight">
                CI/CD Pipeline for Data Engineering in DevOps
              </h1>

              <div className="grid md:grid-cols-12 gap-8 lg:gap-14 items-start">
                {/* Left Column: Book Cover Thumbnail */}
                <div className="md:col-span-5 flex flex-col items-center sm:items-start">
                  <div className="w-full max-w-[320px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950">
                    <img
                      src="/guide-cover.jpg"
                      alt="CI/CD Pipeline for Data Engineering in DevOps"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    OCT 16, 2026 &nbsp;•&nbsp; PiBi Technologies
                  </div>
                </div>

                {/* Right Column: Social Actions, Summary & Download Button */}
                <div className="md:col-span-7 flex flex-col justify-start">
                  {/* Like & Bookmark Buttons */}
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => {
                        setLiked(!liked);
                        setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold border transition-all ${liked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#0066cc]' : ''}`} />
                      <span>LIKE</span>
                      <span className="text-slate-400 font-normal">({likeCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookmarked(!bookmarked)}
                      className={`p-2.5 rounded-lg border transition-all ${bookmarked
                          ? 'bg-blue-50 text-[#0066cc] border-[#0066cc]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      title="Bookmark Guide"
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#0066cc]' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors ml-auto"
                    >
                      {copied ? '✓ Link Copied!' : 'Share'}
                    </button>
                  </div>

                  {/* Excerpt paragraphs extracted directly from cicd.pdf */}
                  <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                    <p>
                      Architecture and data engineering are often framed as simply making change easier. A far more compelling argument is that evolution is about keeping change safe, clear, and deliberate in the face of constant technological and organizational movement.
                    </p>
                    <p>
                      Modern data platforms do more than collect and store data. They process batch workloads, consume real-time events, validate data quality, power analytics, and support AI applications such as Retrieval-Augmented Generation (RAG).
                    </p>
                    <p className="text-slate-600 text-sm md:text-base">
                      A successful code deployment does not mean the data pipeline is working correctly. Traditional CI/CD focuses on application code. Data engineering adds a second thing to protect: the data itself. A production-grade platform must validate both <strong>the software and the data it processes</strong>.
                    </p>
                  </div>

                  {/* Free Download Label + Blue Download Button */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div>
                      <div className="text-xs text-slate-500 font-semibold mb-2">Free download</div>
                      <a
                        href="/cicd.pdf"
                        download="CI-CD-Pipeline-for-Data-Engineering.pdf"
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white font-extrabold text-sm rounded-lg shadow-md transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
                      >
                        <Download className="w-4 h-4" /> DOWNLOAD PDF
                      </a>
                    </div>

                    <div className="sm:self-end">
                      <a
                        href="/cicd.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-lg border border-slate-300 transition-all"
                      >
                        <FileText className="w-4 h-4" /> Read Online
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── BOTTOM SECTION (Matching Image 3) ─────────────────────── */}
            <div className="pt-10 border-t border-slate-200">
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-3">
                The CI/CD for Data Engineering Guide includes:
              </h2>
              <p className="italic text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                The 25 steps across four layers, explained in order. From code validation to real-time streaming and RAG: a production-ready pipeline that is tested, safely deployed, and continuously monitored.
              </p>

              {/* 4 Core Layers Breakdown with Green Bullet points */}
              <div className="space-y-6 text-base md:text-lg text-slate-700 leading-relaxed">
                <div className="flex items-start gap-3.5">
                  <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                  <div>
                    <strong className="text-slate-900 font-bold">
                      Layer A: Source Control & CI Validation (Steps 1–7):
                    </strong>{' '}
                    Pre-merge validation proving code, dependencies, schemas, data quality rules, streaming behavior, and RAG logic are safe without manual checks. Includes static analysis, secrets scanning, unit and contract tests, and automated test gates.
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                  <div>
                    <strong className="text-slate-900 font-bold">
                      Layer B: Build, Package & Release (Steps 8–14):
                    </strong>{' '}
                    Packaging immutable versioned Docker images, DAGs, and SQL migrations; vulnerability scanning and cryptographic signing (SBOM); promotion to staging for integration, e2e, and load tests; policy approval gates, and rolling/canary production deployments.
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                  <div>
                    <strong className="text-slate-900 font-bold">
                      Layer C: Runtime Data Validation & Freshness (Steps 15–20):
                    </strong>{' '}
                    Ingesting batch records, event streams, and RAG documents; schema registry validation; automated quarantine for malformed records (DLQ); transformations to Data Lakes (S3/Delta) & Warehouses; and post-deploy record counts and freshness verification.
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="text-emerald-500 text-2xl font-black shrink-0 leading-none mt-1">•</span>
                  <div>
                    <strong className="text-slate-900 font-bold">
                      Layer D: Observability, Rollback & Improvement (Steps 21–25):
                    </strong>{' '}
                    Continuous monitoring for infrastructure, data drift, and retrieval quality; baselines and golden-set evaluation; automated rollbacks and replay mechanisms; and closing the feedback loop so production incidents become regression tests.
                  </div>
                </div>
              </div>

              {/* AWS Technology Mapping Grid */}
              <div className="mt-10 p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-[#0066cc]" /> Example AWS Technology Mapping
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-xs md:text-sm">
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">CI/CD & Git</span>
                    <span className="font-semibold text-slate-800">GitHub Actions, AWS CodePipeline</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Batch & ETL</span>
                    <span className="font-semibold text-slate-800">AWS Glue, Amazon EMR</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Streaming</span>
                    <span className="font-semibold text-slate-800">Amazon MSK (Kafka), Kinesis</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Lake & Warehouse</span>
                    <span className="font-semibold text-slate-800">Amazon S3, Amazon Redshift</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Orchestration</span>
                    <span className="font-semibold text-slate-800">Amazon MWAA (Airflow), Step Functions</span>
                  </div>
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <span className="text-slate-500 block text-[11px] uppercase font-bold mb-1">Vector & RAG</span>
                    <span className="font-semibold text-slate-800">Amazon OpenSearch Service</span>
                  </div>
                </div>
              </div>

              {/* Production-Readiness Checklist */}
              <div className="mt-8 p-6 md:p-8 rounded-2xl bg-blue-50/70 border border-blue-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Production-Readiness Core Rules
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Automated quality gates stop failures before prod</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>All code, artifacts, schemas & RAG logic versioned</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Replay & recovery designed for partial writes & lag</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-600 font-bold text-base">✓</span>
                    <span>Freshness monitored as well as availability</span>
                  </div>
                </div>
              </div>

              {/* Bottom Download Card */}
              <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">Get the Complete 6-Page PDF Reference</h4>
                  <p className="text-slate-300 text-sm">Download the full architecture guide, 25 steps, diagrams, and checklist.</p>
                </div>
                <a
                  href="/cicd.pdf"
                  download="CI-CD-Pipeline-for-Data-Engineering.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0066cc] hover:bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 shrink-0"
                >
                  <Download className="w-4 h-4" /> DOWNLOAD PDF (FREE)
                </a>
              </div>

            </div>

          </>
          )}
          </main>
        </dialog>
      )}

    </section>
  );
}


export function LearnTabContent() {
  return (
    <div className="relative bg-[#222222] rounded-[2rem] border border-[#333] overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[500px]">

      {/* Left Content */}
      <div className="relative z-10 w-full md:w-[60%] lg:w-[50%] p-10 md:p-16 flex flex-col justify-center bg-[#222222]">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">1) Learn</h2>
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-300">
          Learn AI. <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #1f6fb2, #2ec4b6)' }}>Explore What’s Next.</span>
        </h3>
        <p className="text-slate-300 text-lg leading-relaxed mb-6">
          Through the Madurai AI Community, we explore AI and emerging technologies through practical sessions, discussions, demos and hands-on learning.
        </p>

        <Link href="/meetings" className="inline-block bg-[#1f2937] border border-slate-700 text-slate-300 px-5 py-2.5 rounded-full font-medium mb-8 w-max text-sm shadow-sm hover:scale-105 transition-transform cursor-pointer">
          With 65+ weeks of community learning
        </Link>


        <div className="flex flex-wrap gap-4">
          <Link href="/meetings" className="px-8 py-3.5 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_4px_15px_rgba(46,196,182,0.3)] border-0" style={{ background: 'linear-gradient(to right, #1f6fb2, #2ec4b6)' }}>
            Upcoming Sessions &rarr;
          </Link>
          <Link href="/meetings?tab=past" className="px-8 py-3.5 bg-slate-700/50 hover:bg-slate-600 text-white font-bold rounded-full transition-all hover:scale-105 border border-slate-600">
            Past Sessions &rarr;
          </Link>
        </div>
      </div>

      {/* Right Image with Diagonal Clip (Desktop) */}
      <div className="absolute top-0 right-0 w-[50%] lg:w-[55%] h-full z-0 hidden md:block overflow-hidden"
        style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)', WebkitClipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' }}>
        <img src="/lean.jpg" alt="Learn AI" className="w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#222222] via-[#222222]/40 to-transparent pointer-events-none"></div>
      </div>

      {/* Mobile Image */}
      <div className="w-full h-64 block md:hidden relative overflow-hidden">
        <img src="/lean.jpg" alt="Learn AI" className="w-full h-full object-cover" style={{ objectPosition: 'center 20%' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#222222] to-transparent pointer-events-none"></div>
      </div>

    </div>

  );
}

export function ContributeTabContent() {

  const areas = [
    { title: "AI Training Data", desc: "Datasets and evaluation resources that help AI learn better.", image: "/ai.jpeg" },
    { title: "SLM & AI Models", desc: "Small, efficient and domain-focused models for real applications.", image: "/slm.jpeg" },
    { title: "AI Assistants", desc: "Assistants that make knowledge and information easier to access.", image: "/ai ass.jpeg" },
    { title: "AI Copilots", desc: "AI that works alongside people to help with real tasks.", image: "/aico.jpeg" },
    { title: "Document Intelligence", desc: "Tools that turn documents and information into something useful.", image: "/doc.jpeg" },
    { title: "Workflow Bots & AI Agents", desc: "Agents and workflows that can understand tasks, use tools and get work done.", image: "/work.jpeg" },
  ];

  return (
    <div className="max-w-7xl mx-auto relative z-10">
      <AnimatedFadeIn className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">2) Contribute</h2>
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-300">Take What You Learn Further.</h3>
        <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
          The Madurai AI Community is where we learn, explore and experiment with AI.
          <strong className="text-white block mt-2">Pi Bi Open Intelligence is where those ideas can become something others can use, learn from and build upon.</strong>
        </p>
      </AnimatedFadeIn>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 text-left">
        {areas.map((area, idx) => (
          <AnimatedFadeIn key={idx} delay={idx * 0.1} className="bg-[#363636] rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="w-full h-52 overflow-hidden">
              <img src={area.image} alt={area.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold text-[#22d3ee] mb-3">{area.title}</h3>
              <p className="text-slate-300 leading-relaxed text-sm">{area.desc}</p>
            </div>
          </AnimatedFadeIn>
        ))}
      </div>

      <AnimatedFadeIn delay={0.6} className="bg-gradient-to-r from-black/40 via-black/10 to-black/40 backdrop-blur-md border border-white/10 text-white rounded-[2rem] p-10 md:p-12 text-center shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Have an idea but not sure where it fits?</h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">Start with the community. We can explore it together.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contribute" className="px-8 py-4 bg-white text-[#1f6fb2] font-bold rounded-full transition-all hover:scale-105 shadow-[0_4px_15px_rgba(255,255,255,0.2)]">
              Contribute to Open Intelligence &rarr;
            </Link>
            <Link href="/contact-us" className="px-8 py-4 bg-transparent text-white font-bold rounded-full transition-all hover:bg-white/10 hover:scale-105 border border-white/50">
              Share Your Contribution &rarr;
            </Link>
          </div>
        </div>
      </AnimatedFadeIn>
    </div>

  );
}

export function ApplyTabContent() {

  const problems = [
    { title: "Health & Wellbeing", desc: "Prevention, early screening, health assistance, elderly care and public-health intelligence.", icon: <HeartPulse className="w-8 h-8" /> },
    { title: "Food & Agriculture", desc: "Crop health, water use, pest detection, farming assistance and food security.", icon: <Leaf className="w-8 h-8" /> },
    { title: "Learning & Potential", desc: "AI tutors, personalized learning, skills and knowledge access.", icon: <BookOpen className="w-8 h-8" /> },
    { title: "Climate & Resources", desc: "Floods, heat, drought, water, forests, waste and biodiversity.", icon: <Globe className="w-8 h-8" /> },
    { title: "Accessibility & Inclusion", desc: "Language, speech, vision, sign language and assistive tech.", icon: <Accessibility className="w-8 h-8" /> },
    { title: "Public Services", desc: "Citizen assistance, government services, documents, and local information.", icon: <Building2 className="w-8 h-8" /> },
    { title: "Work & Livelihoods", desc: "Jobs, skills, small businesses, entrepreneurship and economic opportunities.", icon: <Briefcase className="w-8 h-8" /> },
    { title: "Disaster & Humanitarian", desc: "Early warnings, emergency response, crisis communication and relief.", icon: <TriangleAlert className="w-8 h-8" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <AnimatedFadeIn>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">3) Apply</h2>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-300">
            Apply AI to <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>Problems That Matter.</span>
          </h3>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            Pi Bi Open Intelligence brings open datasets, models, assistants and AI agents into real-world use, focusing on problems that affect people, communities and the planet.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="#explore" className="px-8 py-4 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_8px_20px_rgba(46,196,182,0.3)] border-0 whitespace-nowrap text-center" style={{ background: 'linear-gradient(135deg, #1f6fb2, #2ec4b6)' }}>
              Explore Problems We Can Solve &rarr;
            </Link>
            <Link href="#propose" className="px-8 py-4 bg-white text-slate-800 border-2 border-slate-200 font-bold rounded-full transition-all hover:border-[#2ec4b6] hover:text-[#1f6fb2] shadow-[0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_15px_rgba(0,0,0,0.1)] hover:-translate-y-1 whitespace-nowrap text-center">
              Propose an AI Use Case
            </Link>
          </div>
        </AnimatedFadeIn>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((prob, idx) => {
          return (
            <AnimatedFadeIn key={idx} delay={idx * 0.1} className="group">
              <div className="h-full bg-gradient-to-br from-[#3285a8] to-[#256c8c] p-8 rounded-[2rem] shadow-sm border border-[#4eb1d9]/30 hover:border-white/50 hover:shadow-2xl hover:shadow-[#3285a8]/50 hover:-translate-y-3 hover:scale-[1.02] transition-all duration-500 flex flex-col relative overflow-hidden group cursor-pointer">

                {/* Decorative internal glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:bg-white/20 transition-all duration-700"></div>

                {/* Super Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-sm border border-white/20 text-white group-hover:bg-white group-hover:text-[#3285a8] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] relative z-10">
                  <span className="drop-shadow-sm transition-colors duration-500">{prob.icon}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 relative z-10 group-hover:text-teal-100 transition-colors duration-300">{prob.title}</h3>
                <p className="text-blue-100/90 text-sm leading-relaxed mt-auto relative z-10 group-hover:text-white transition-colors duration-300">{prob.desc}</p>
              </div>
            </AnimatedFadeIn>
          )
        })}
      </div>
    </div>

  );
}

export function EmpowerTabContent() {

  const topics = [
    { title: "AI & Machine Learning", desc: "Explore practical knowledge, research, tools and emerging developments across modern AI and machine learning.", icon: <img src="/11.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="AI logo" /> },
    { title: "Data Engineering", desc: "Discover resources on building reliable data systems, analytics platforms and data foundations for AI.", icon: <img src="/22.png" className="w-full h-full object-contain scale-90 grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Data logo" /> },
    { title: "Infrastructure & Cloud", desc: "Learn about AI infrastructure, cloud platforms, GPUs, edge computing and modern technology operations.", icon: <img src="/33.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Cloud logo" /> },
    { title: "Digital Transformation", desc: "Explore how AI and emerging technologies are changing businesses, processes and customer experiences.", icon: <img src="/44.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Digital logo" /> },
    { title: "Product & Growth", desc: "Find practical insights on building AI products, product strategy, customer adoption and sustainable growth.", icon: <img src="/55.png" className="w-full h-full object-contain scale-[1.7] grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Growth logo" /> },
    { title: "Security & Governance", desc: "Explore resources covering AI security, privacy, governance, compliance and responsible technology.", icon: <img src="/66.png" className="w-full h-full object-contain scale-90 grayscale contrast-[3] invert mix-blend-screen transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" alt="Security logo" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto relative z-10">

      {/* Header Section */}
      <AnimatedFadeIn className="text-center max-w-4xl mx-auto mb-20">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">4) Empower</h2>
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-300">
          Find What You Need to Learn, Build and Grow.
        </h3>
        <p className="text-xl text-white/90 font-medium leading-relaxed mb-6">
          Open Intelligence is not only about building technology. It is also about making useful knowledge easier to find and easier to use.
        </p>
      </AnimatedFadeIn>

      {/* Topics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {topics.map((topic, idx) => (
          <AnimatedFadeIn key={idx} delay={0.1 * idx} className="h-full bg-black/20 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] hover:bg-black/40 hover:border-[#2ec4b6]/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-500 group flex flex-col items-center text-center relative overflow-hidden cursor-pointer">

            {/* Subtle elegant glow on hover */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#2ec4b6]/0 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:bg-[#2ec4b6]/20 transition-all duration-700"></div>

            {/* Transparent Icon Container for perfect blending */}
            <div className="w-14 h-14 mx-auto flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 relative z-10">
              <div className="w-full h-full drop-shadow-sm transition-colors duration-500">{topic.icon}</div>
            </div>

            <h4 className="font-bold text-xl mb-3 text-white relative z-10 transition-transform duration-300">{topic.title}</h4>
            <p className="text-white/80 text-sm leading-relaxed relative z-10 group-hover:text-white transition-colors duration-300 mt-auto">{topic.desc}</p>

            {/* Subtle Sliding Arrow */}
            <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 translate-x-4 transition-all duration-500 text-[#2ec4b6] font-bold text-xl">
              &rarr;
            </div>
          </AnimatedFadeIn>
        ))}
      </div>

      {/* Action Banner */}
      <AnimatedFadeIn delay={0.4}>
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-12 text-center bg-black/30 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left flex-1">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Exclusive Member Content</h3>
              <p className="text-white/90 text-lg max-w-2xl">
                Selected technical resources and partner content are also available exclusively to Pi Bi Open Intelligence members.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link href="/explore" className="px-8 py-4 bg-white text-[#1f6fb2] font-bold rounded-full transition-all hover:scale-105 shadow-xl text-center">
                Explore Resources &rarr;
              </Link>
              <Link href="#join" className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-bold rounded-full transition-all hover:scale-105 border border-white text-center">
                Become a Member &rarr;
              </Link>
            </div>
          </div>
        </div>
      </AnimatedFadeIn>

    </div>

  );
}

export function FeatureTabsSection() {
  const [activeTab, setActiveTab] = React.useState(0);
  const tabs = ['Learn AI', 'Contribute', 'Apply AI', 'Empower'];

  return (
    <section className="py-24 px-4 bg-[#111111] text-white relative">
      <div className="max-w-[95%] xl:max-w-[90rem] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">

        {/* Left Side: Sticky Vertical Tabs */}
        <div className="lg:w-1/4 relative">
          <div className="sticky top-32 flex flex-col space-y-6">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`text-left text-3xl md:text-4xl font-extrabold pl-6 py-2 border-l-4 transition-all duration-300 ${activeTab === idx
                  ? 'border-[#ff5e00] text-white'
                  : 'border-transparent text-slate-600 hover:text-slate-400'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Tab Content */}
        <div className="lg:w-3/4 min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 0 && <LearnTabContent />}
              {activeTab === 1 && <ContributeTabContent />}
              {activeTab === 2 && <ApplyTabContent />}
              {activeTab === 3 && <EmpowerTabContent />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
