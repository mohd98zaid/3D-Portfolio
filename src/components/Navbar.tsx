import { useEffect, useState, useCallback } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const isTouchDevice = () => {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
};

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  }, []);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: isTouchDevice() ? 1 : 1.7,
      speed: isTouchDevice() ? 1 : 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const onDesktopLinkClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        if (section) {
          e.preventDefault();
          smoother.scrollTo(section, true, "top top");
        }
      }
    };

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".header ul a"));
    links.forEach((element) => {
      element.addEventListener("click", onDesktopLinkClick);
    });

    const onResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((element) => {
        element.removeEventListener("click", onDesktopLinkClick);
      });
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      smoother?.kill();
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img src="/images/profile.jpg" alt="MZ Profile" className="navbar-profile-pic" decoding="async" />
        </a>
        <a
          href="https://www.linkedin.com/in/mohd98zaid/"
          className="navbar-connect"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
        >
          linkedin.com/in/mohd98zaid
        </a>

        {/* Hamburger button - mobile only */}
        <button
          className={`navbar-hamburger ${mobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop nav */}
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="About" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="Work" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="Contact" />
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile nav overlay */}
      <div className={`nav-mobile-overlay ${mobileMenuOpen ? "active" : ""}`}>
        <ul>
          <li>
            <a href="#about" onClick={closeMobileMenu}>About</a>
          </li>
          <li>
            <a href="#work" onClick={closeMobileMenu}>Work</a>
          </li>
          <li>
            <a href="#contact" onClick={closeMobileMenu}>Contact</a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/mohd98zaid/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>

      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
