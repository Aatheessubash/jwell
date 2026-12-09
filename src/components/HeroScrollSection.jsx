import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ArrowRight, Gem } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 139;

const CHAPTERS = [
  {
    range: [0, 58],
    badge: "FINE JEWELLERY",
    title: "Timeless Brilliance",
    subtitle: "Discover pieces designed to make every moment unforgettable.",
    label: "01 • The Muse"
  },
  {
    range: [59, 94],
    badge: "HAUTE JOAILLERIE",
    title: "Timeless Brilliance",
    subtitle: "Masterfully cut floating diamonds suspended in seamless champagne silk harmony.",
    label: "02 • The Solitaire"
  },
  {
    range: [95, 120],
    badge: "ATELIER CRAFTSMANSHIP",
    title: "Timeless Brilliance",
    subtitle: "A symphony of ergonomics and platinum setting, embracing every gesture.",
    label: "03 • The Touch"
  },
  {
    range: [121, 138],
    badge: "SIGNATURE FINALE",
    title: "Timeless Brilliance",
    subtitle: "An eternal devotion to clarity, cut, and peerless brilliance.",
    label: "04 • The Radiance"
  }
];

export default function HeroScrollSection({ onProgressUpdate, onExploreClick }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const particleCanvasRef = useRef(null);

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const animStateRef = useRef({
    images: [],
    loadedCount: 0,
    currentFrame: 0,
    targetFrame: 0,
    scrollProgress: 0,
    isLoaded: false,
    mousePos: { x: 0, y: 0, targetX: 0, targetY: 0 },
  });

  // Responsive check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Preload frames
  useEffect(() => {
    let isCancelled = false;
    const isMobileDevice = window.innerWidth <= 768;
    const folder = isMobileDevice ? '/assets/frames-mobile' : '/assets/frames';
    const images = new Array(TOTAL_FRAMES);
    let loaded = 0;

    const onFrameLoad = () => {
      if (isCancelled) return;
      loaded++;
      animStateRef.current.loadedCount = loaded;
      const progressPercent = (loaded / TOTAL_FRAMES) * 100;
      if (onProgressUpdate) {
        onProgressUpdate(progressPercent);
      }

      if (loaded === TOTAL_FRAMES) {
        animStateRef.current.isLoaded = true;
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIdx = String(i).padStart(3, '0');
      img.src = `${folder}/frame_${paddedIdx}.webp`;
      img.onload = onFrameLoad;
      img.onerror = () => {
        img.src = `/assets/frames/frame_${paddedIdx}.webp`;
        img.onload = onFrameLoad;
      };
      images[i - 1] = img;
    }

    animStateRef.current.images = images;

    return () => {
      isCancelled = true;
    };
  }, [onProgressUpdate]);

  // Mouse Parallax listener
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.innerWidth <= 768) return;
      const normX = (e.clientX / window.innerWidth) - 0.5;
      const normY = (e.clientY / window.innerHeight) - 0.5;
      animStateRef.current.mousePos.targetX = normX;
      animStateRef.current.mousePos.targetY = normY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Main Canvas Render Loop (RAF) & Lerp Interpolation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    let animationFrameId;

    const render = () => {
      const state = animStateRef.current;
      const { images, mousePos } = state;

      mousePos.x += (mousePos.targetX - mousePos.x) * 0.05;
      mousePos.y += (mousePos.targetY - mousePos.y) * 0.05;

      state.currentFrame += (state.targetFrame - state.currentFrame) * 0.15;
      const frameIdx = Math.min(
        Math.max(Math.round(state.currentFrame), 0),
        TOTAL_FRAMES - 1
      );

      const activeImg = images[frameIdx];
      if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = canvas.clientWidth;
        const ch = canvas.clientHeight;

        if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
          canvas.width = cw * dpr;
          canvas.height = ch * dpr;
        }

        ctx.save();
        ctx.scale(dpr, dpr);

        const imgRatio = activeImg.naturalWidth / activeImg.naturalHeight;
        const canvasRatio = cw / ch;
        let renderW, renderH, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
          renderW = cw;
          renderH = cw / imgRatio;
          offsetX = 0;
          offsetY = (ch - renderH) / 2;
        } else {
          renderH = ch;
          renderW = ch * imgRatio;
          offsetX = (cw - renderW) / 2;
          offsetY = 0;
        }

        let dynamicScale = 1.0;
        let dynamicTranslateX = mousePos.x * 6;
        let dynamicTranslateY = mousePos.y * 6;

        if (frameIdx < 58) {
          dynamicScale = 1.0 + (frameIdx / 58) * 0.04;
        } else if (frameIdx >= 59 && frameIdx <= 94) {
          const ringProgress = (frameIdx - 59) / 35;
          dynamicScale = 1.015 + Math.sin(ringProgress * Math.PI) * 0.025;
          dynamicTranslateX += Math.cos(ringProgress * Math.PI * 2) * 5;
        } else {
          dynamicScale = 1.01;
        }

        ctx.translate(cw / 2, ch / 2);
        ctx.scale(dynamicScale, dynamicScale);
        ctx.translate(-cw / 2 + dynamicTranslateX, -ch / 2 + dynamicTranslateY);

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        // 100% Crystal-clear rendering: no white wash, no tinting
        ctx.drawImage(activeImg, offsetX, offsetY, renderW, renderH);

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Ambient Sparkling Gold Particles Canvas
  useEffect(() => {
    const pCanvas = particleCanvasRef.current;
    if (!pCanvas) return;
    const pCtx = pCanvas.getContext('2d');
    let pAnimId;

    const count = window.innerWidth <= 768 ? 20 : 42;
    const particles = [];

    const resize = () => {
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * pCanvas.width,
        y: Math.random() * pCanvas.height,
        size: Math.random() * 2.0 + 0.8,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -Math.random() * 0.4 - 0.1,
        opacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }

    let time = 0;
    const renderParticles = () => {
      time += 0.02;
      pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < -10) {
          p.y = pCanvas.height + 10;
          p.x = Math.random() * pCanvas.width;
        }
        if (p.x < -10) p.x = pCanvas.width + 10;
        if (p.x > pCanvas.width + 10) p.x = -10;

        const currentOpacity = Math.max(
          0.1,
          p.opacity + Math.sin(time + p.twinkleOffset) * 0.25
        );

        pCtx.save();
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        const grad = pCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 1.6);
        grad.addColorStop(0, `rgba(255, 238, 190, ${currentOpacity})`);
        grad.addColorStop(0.5, `rgba(197, 160, 89, ${currentOpacity * 0.5})`);
        grad.addColorStop(1, 'rgba(197, 160, 89, 0)');

        pCtx.fillStyle = grad;
        pCtx.fill();

        if (p.size > 2.0 && currentOpacity > 0.4) {
          pCtx.strokeStyle = `rgba(255, 255, 255, ${currentOpacity * 0.5})`;
          pCtx.lineWidth = 0.5;
          pCtx.beginPath();
          pCtx.moveTo(p.x - 2.5, p.y);
          pCtx.lineTo(p.x + 2.5, p.y);
          pCtx.moveTo(p.x, p.y - 2.5);
          pCtx.lineTo(p.x, p.y + 2.5);
          pCtx.stroke();
        }

        pCtx.restore();
      }

      pAnimId = requestAnimationFrame(renderParticles);
    };

    pAnimId = requestAnimationFrame(renderParticles);

    return () => {
      cancelAnimationFrame(pAnimId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // GSAP ScrollTrigger
  useEffect(() => {
    const triggerElement = containerRef.current;
    if (!triggerElement) return;

    animStateRef.current.targetFrame = 0;
    animStateRef.current.currentFrame = 0;

    const st = ScrollTrigger.create({
      id: 'hero-scroll',
      trigger: triggerElement,
      start: 'top top',
      end: '+=350%',
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = Math.min(Math.max(self.progress, 0), 1);
        const targetFrame = progress * (TOTAL_FRAMES - 1);
        animStateRef.current.targetFrame = targetFrame;
        animStateRef.current.scrollProgress = progress;

        const chapterIdx = CHAPTERS.findIndex(
          (c) => targetFrame >= c.range[0] && targetFrame <= c.range[1]
        );
        if (chapterIdx !== -1) {
          setActiveChapterIndex(chapterIdx);
        }
      }
    });

    return () => {
      st.kill();
    };
  }, []);

  const activeChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#FAF7F2',
      }}
    >
      {/* 1. Underlying warm ivory silk base */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#FAF7F2',
          zIndex: 1,
        }}
      />

      {/* 2. Main Full-Screen Canvas (100% Clear & Crisp) */}
      <div
        className="hero-canvas-container"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <canvas
          ref={canvasRef}
          className="hero-canvas"
          style={{
            transform: isMobile
              ? 'none'
              : `perspective(1200px) rotateY(${animStateRef.current.mousePos.x * 2.5}deg) rotateX(${-animStateRef.current.mousePos.y * 2.5}deg)`,
          }}
        />
      </div>

      {/* 3. Subtle Drift Particles Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="particles-canvas"
        style={{ zIndex: 3 }}
      />

      {/* 4. Ultra-soft feather gradient on the left edge only - NEVER white misty */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 4,
          pointerEvents: 'none',
          background: isMobile
            ? 'linear-gradient(to bottom, rgba(250, 247, 242, 0.3) 0%, rgba(250, 247, 242, 0) 30%, rgba(250, 247, 242, 0.25) 100%)'
            : 'linear-gradient(to right, rgba(250, 247, 242, 0.3) 0%, rgba(250, 247, 242, 0.1) 20%, rgba(250, 247, 242, 0) 40%)',
        }}
      />

      {/* 5. Left-side Clean Luxury Text Content (Floating freely without boxed outlines) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: isMobile ? '100%' : '50%',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: isMobile ? '0 28px' : '0 6vw',
          pointerEvents: 'none',
        }}
      >
        <div style={{ maxWidth: '520px', pointerEvents: 'all' }}>
          {/* Small label: “FINE JEWELLERY” */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 14px',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              border: '1px solid rgba(197, 160, 89, 0.35)',
              boxShadow: '0 2px 10px rgba(197, 160, 89, 0.12)',
              marginBottom: '20px',
            }}
          >
            <Sparkles size={13} color="#C5A059" />
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.24em',
                color: '#A6823B',
                textTransform: 'uppercase',
              }}
            >
              {activeChapter.badge}
            </span>
          </div>

          {/* Large Serif Title: “Timeless Brilliance” */}
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: isMobile ? '42px' : 'clamp(52px, 5vw, 74px)',
              lineHeight: 1.05,
              fontWeight: 400,
              color: '#1A1918',
              letterSpacing: '-0.02em',
              marginBottom: '20px',
              textShadow: '0 2px 16px rgba(255, 255, 255, 0.7)',
            }}
          >
            {activeChapter.title}
          </h1>

          {/* Description: “Discover pieces designed to make every moment unforgettable.” */}
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: isMobile ? '19px' : '22px',
              lineHeight: 1.45,
              fontWeight: 400,
              color: '#34312C',
              letterSpacing: '0.01em',
              marginBottom: '36px',
              maxWidth: '460px',
              textShadow: '0 1px 12px rgba(255, 255, 255, 0.9)',
            }}
          >
            {activeChapter.subtitle}
          </p>

          {/* Gold Button: “Explore Collection” */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <button
              onClick={onExploreClick}
              className="btn-gold"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 36px',
                borderRadius: '40px',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '12px',
              }}
            >
              <span>Explore Collection</span>
              <ArrowRight size={15} />
            </button>

            {/* Atelier Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#4A463F',
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontWeight: 500,
              }}
            >
              <Gem size={14} color="#C5A059" />
              <span>GIA Certified 18K Gold</span>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Right Side Chapter Journey Indicator (Far right edge, sleek vertical) */}
      <div
        className="hidden-mobile"
        style={{
          position: 'absolute',
          right: '28px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 15,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '20px',
          pointerEvents: 'all',
        }}
      >
        {CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeChapterIndex;
          return (
            <div
              key={idx}
              onClick={() => {
                const st = ScrollTrigger.getById('hero-scroll');
                if (st) {
                  const targetProg = ch.range[0] / (TOTAL_FRAMES - 1);
                  window.scrollTo({
                    top: st.start + targetProg * (st.end - st.start),
                    behavior: 'smooth'
                  });
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                opacity: isActive ? 1 : 0.4,
                transition: 'all 0.3s ease',
              }}
            >
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '9px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: isActive ? '#1A1918' : '#7A756D',
                  fontWeight: isActive ? 600 : 500,
                  textShadow: '0 1px 6px rgba(255, 255, 255, 0.9)',
                }}
              >
                {ch.label}
              </span>
              <div
                style={{
                  width: isActive ? '24px' : '8px',
                  height: '2px',
                  backgroundColor: isActive ? '#C5A059' : '#1A1918',
                  transition: 'all 0.3s ease',
                  borderRadius: '1px',
                  boxShadow: isActive ? '0 0 8px rgba(197, 160, 89, 0.8)' : 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* 7. Bottom Scroll Hint */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 12,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '9px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#6B665F',
            fontWeight: 500,
            textShadow: '0 1px 6px rgba(255, 255, 255, 0.8)',
          }}
        >
          Scroll To Experience
        </span>
        <div
          style={{
            width: '1px',
            height: '28px',
            backgroundColor: 'rgba(197, 160, 89, 0.5)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(to bottom, #C5A059, transparent)',
              animation: 'scrollDownHint 2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollDownHint {
          0% { transform: translateY(-100%); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
