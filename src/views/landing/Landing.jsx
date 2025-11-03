import React, { useEffect, useRef, useState } from "react";
import "./landing.css";

export default function LandingHero({
  text = "Design. Code. Inspire.",
  particleCount = 80,
  typeSpeed = 120,
  loopDelay = 2000,
}) {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(null);
  const resizeRef = useRef(null);
  const particlesRef = useRef([]);
  const [typed, setTyped] = useState("");

  // ---- Typing effect ----
    useEffect(() => {
    let cancelled = false;
    const clean = (text ?? "").replace(/\s+/g, " ").trim(); // remove leading space etc.
    let i = 0;
    let timerId;

    const typeStep = () => {
        if (cancelled) return;
        setTyped(clean.slice(0, i + 1)); // always shows from first char
        i += 1;

        if (i < clean.length) {
        timerId = setTimeout(typeStep, typeSpeed);
        } else {
        timerId = setTimeout(() => {
            if (cancelled) return;
            i = 0;
            setTyped("");
            typeStep();
        }, loopDelay);
        }
    };

    // Start immediately (no first-character delay)
    typeStep();

    return () => {
        cancelled = true;
        if (timerId) clearTimeout(timerId);
    };
    }, [text, typeSpeed, loopDelay]);


  // ---- Particles (canvas) ----
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctxRef.current = ctx;

    const init = () => {
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const { clientWidth: w, clientHeight: h } = canvas.parentElement;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // scale for crispness

      // init particles
      const arr = [];
      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * w;
        const y = Math.random() * h;
        const dx = (Math.random() - 0.5) * 0.5;
        const dy = (Math.random() - 0.5) * 0.5;
        arr.push({ x, y, dx, dy, size });
      }
      particlesRef.current = arr;
    };

    const animate = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.8)";

      const parts = particlesRef.current;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    init();
    animate();

    // resize handler
    const onResize = () => {
      cancelAnimationFrame(rafRef.current);
      init();
      animate();
    };
    window.addEventListener("resize", onResize);
    resizeRef.current = onResize;

    // cleanup
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resizeRef.current) window.removeEventListener("resize", resizeRef.current);
    };
  }, [particleCount]);

  return (
    <div className="hero">
      <canvas id="particles" ref={canvasRef} />
      <div className="hero-content">
        <h1 id="typing-text">{typed}</h1>
        <p>Smart quizzes designed for developers and tech enthusiasts.</p>
      </div>
    </div>
  );
}
