"use client";
import { useEffect, useRef, useState } from "react";

/** Adds `is-in` to every [data-reveal] element the first time it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Thin reading-progress line under the header. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><div ref={ref} /></div>;
}

/** Plays a muted demo clip over the project screenshot while the row is hovered. */
export function HoverPreview({ src, label }: { src: string; label: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const vid = v.current;
    const row = vid?.closest(".project-row");
    if (!vid || !row) return;
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const enter = () => {
      timer = setTimeout(() => {
        if (!vid.src) vid.src = src;
        vid.currentTime = 0;
        vid.play().then(() => setOn(true)).catch(() => {});
      }, 180);
    };
    const leave = () => { if (timer) clearTimeout(timer); vid.pause(); setOn(false); };
    row.addEventListener("mouseenter", enter);
    row.addEventListener("mouseleave", leave);
    return () => { row.removeEventListener("mouseenter", enter); row.removeEventListener("mouseleave", leave); };
  }, [src]);
  return (
    <div className={`hover-preview${on ? " is-playing" : ""}`} aria-hidden="true">
      <video ref={v} muted loop playsInline preload="none" />
      <span className="hover-preview__tag"><i /> Playing: {label}</span>
    </div>
  );
}
