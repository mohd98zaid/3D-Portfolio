import { lazy, PropsWithChildren, Suspense, useEffect, useRef, useState } from "react";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import setSplitText from "./utils/splitText";

const About = lazy(() => import("./About"));
const Career = lazy(() => import("./Career"));
const Contact = lazy(() => import("./Contact"));
const WhatIDo = lazy(() => import("./WhatIDo"));
const Work = lazy(() => import("./Work"));
const TechStack = lazy(() => import("./TechStack"));

const isTouchDevice = () => {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [isTouch, setIsTouch] = useState<boolean>(isTouchDevice());
  const [shouldLoadTechStack, setShouldLoadTechStack] = useState(false);
  const techStackSlotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let resizeTimeout: number | undefined;
    const resizeHandler = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        setSplitText();
      }, 150);
      setIsDesktopView(window.innerWidth > 1024);
      setIsTouch(isTouchDevice());
    };
    setSplitText();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.clearTimeout(resizeTimeout);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  useEffect(() => {
    if (!isDesktopView || isTouch || shouldLoadTechStack) return;
    const el = techStackSlotRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShouldLoadTechStack(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadTechStack(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktopView, isTouch, shouldLoadTechStack]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <Suspense fallback={<div className="fallback-loader">Loading content...</div>}>
              <About />
              <WhatIDo />
              <Career />
              <Work />
              {/* Defer heavy Rapier/Three TechStack chunk until scrolled near */}
              {isDesktopView && !isTouch && (
                <div ref={techStackSlotRef} className="techstack-slot">
                  {shouldLoadTechStack ? (
                    <Suspense fallback={<div className="techstack" />}>
                      <TechStack />
                    </Suspense>
                  ) : (
                    <div className="techstack">
                      <h2>Tech stack</h2>
                    </div>
                  )}
                </div>
              )}
              <Contact />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
