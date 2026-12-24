import { useEffect, useState, useRef } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (percent >= 100) {
      const t1 = window.setTimeout(() => {
        setLoaded(true);
        const t2 = window.setTimeout(() => {
          setIsLoaded(true);
        }, 350);
        timersRef.current.push(t2);
      }, 200);
      timersRef.current.push(t1);
    }
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    import("./utils/initialFX").then((module) => {
      if (cancelled) return;
      setClicked(true);
      const t = window.setTimeout(() => {
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 450);
      timersRef.current.push(t);
    });
    return () => {
      cancelled = true;
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          <img src="/images/profile.jpg" alt="MZ Profile" className="navbar-profile-pic" decoding="async" />
        </a>
        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <video
          className={`loading-video ${clicked ? "video-fade-out" : ""}`}
          src="/videos/loading-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="loading-marquee">
          <Marquee>
            <span> AI Engineer · GenAI Architect</span> <span>RAG · LangGraph · MCP · LLM Evals</span>
            <span> AI Engineer · GenAI Architect</span> <span>RAG · LangGraph · MCP · LLM Evals</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let interval: number | undefined;

  function startSlow() {
    interval = window.setInterval(() => {
      if (percent <= 50) {
        percent = Math.min(100, percent + Math.round(Math.random() * 5));
        setLoading(percent);
      } else {
        window.clearInterval(interval);
        interval = window.setInterval(() => {
          percent = Math.min(92, percent + Math.round(Math.random()));
          setLoading(percent);
          if (percent > 91) {
            window.clearInterval(interval);
          }
        }, 2000);
      }
    }, 100);
  }

  startSlow();

  function cancel() {
    if (interval !== undefined) {
      window.clearInterval(interval);
      interval = undefined;
    }
  }

  function clear() {
    cancel();
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      cancel();
      const step = Math.max(2, Math.ceil((100 - percent) / 10));
      interval = window.setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + step);
          setLoading(percent);
        } else {
          cancel();
          resolve(percent);
        }
      }, 16);
    });
  }

  return { loaded, clear, cancel };
};
