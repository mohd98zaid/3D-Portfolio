import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const isTouchDevice = () => {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip cursor on touch devices - no mouse, wastes battery
    if (isTouchDevice()) return;

    let hover = false;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.18, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.18, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      if (!hover) {
        xTo(e.clientX);
        yTo(e.clientY);
      }
    };

    let activeTarget: HTMLElement | null = null;
    const onPointerOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (!target || target === activeTarget) return;
      activeTarget = target;
      const mode = target.dataset.cursor;
      if (mode === "icons") {
        const rect = target.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        cursor.classList.remove("cursor-disable");
        xTo(rect.left);
        yTo(rect.top);
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      } else if (mode === "disable") {
        cursor.classList.add("cursor-disable");
        cursor.classList.remove("cursor-icons");
        hover = false;
      }
    };

    const onPointerOut = (e: MouseEvent) => {
      const fromTarget = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const toTarget = (e.relatedTarget as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (fromTarget && fromTarget !== toTarget) {
        activeTarget = null;
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onPointerOver);
    document.addEventListener("mouseout", onPointerOut);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onPointerOver);
      document.removeEventListener("mouseout", onPointerOut);
    };
  }, []);

  // Don't render cursor element on touch devices
  if (isTouchDevice()) return null;

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
