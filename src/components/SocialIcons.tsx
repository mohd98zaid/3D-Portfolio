import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { MdEmail } from "react-icons/md";
import { useEffect, useState } from "react";
import HoverLinks from "./HoverLinks";
import { getInitialResumeUrl, resolveResumeUrl } from "../utils/resume";

const isTouchDevice = () => {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

const SocialIcons = () => {
  useEffect(() => {
    // Skip mouse-follow animation on touch devices
    if (isTouchDevice()) return;

    const social = document.getElementById("social") as HTMLElement;
    if (!social) return;

    const cleanupFns: (() => void)[] = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;
      if (!link) return;

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          link.style.setProperty("--siLeft", `${x}px`);
          link.style.setProperty("--siTop", `${y}px`);
        } else {
          link.style.setProperty("--siLeft", "50%");
          link.style.setProperty("--siTop", "50%");
        }
      };

      const onMouseLeave = () => {
        link.style.setProperty("--siLeft", "50%");
        link.style.setProperty("--siTop", "50%");
      };

      elem.addEventListener("mousemove", onMouseMove);
      elem.addEventListener("mouseleave", onMouseLeave);

      cleanupFns.push(() => {
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  const [resumeUrl, setResumeUrl] = useState(getInitialResumeUrl);

  useEffect(() => {
    let active = true;
    resolveResumeUrl().then((url) => {
      if (active) setResumeUrl(url);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/mohd98zaid"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/mohd98zaid/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="mailto:mohd98zaid@gmail.com"
            aria-label="Email"
          >
            <MdEmail />
          </a>
        </span>
        <span>
          <a
            href="https://wa.me/918726196645"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </span>
      </div>
      <a className="resume-button" href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Download Resume">
        <HoverLinks text="Resume" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
