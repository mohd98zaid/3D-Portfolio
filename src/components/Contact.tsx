import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { portfolioData } from "@/data/portfolioContent";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Location &amp; direct</h4>
            <ul className="contact-desc">
              <li>Lucknow, India</li>
              <li>
                <a href="tel:+918726196645" data-cursor="disable">
                  +91 8726196645
                </a>
              </li>
              <li>
                <a href="mailto:mohd98zaid@gmail.com" data-cursor="disable">
                  mohd98zaid@gmail.com
                </a>
              </li>
            </ul>
            <h4>Education</h4>
            <ul className="contact-desc">
              <li>
                B.Tech, Computer Science and Engineering <br />
                Dr. APJ Abdul Kalam Technical University, Lucknow · 2015 – 2019
              </li>
            </ul>
            <h4>Certifications</h4>
            <ul className="contact-desc">
              {portfolioData.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/mohd98zaid"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/mohd98zaid/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:mohd98zaid@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="https://wa.me/918726196645"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
            <a
              href="/Zaid_GenAI_CV.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              CV (Global) <MdArrowOutward />
            </a>
            <a
              href="/Zaid_GenAI_CV_Gulf_GCC.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              CV (UAE / GCC) <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed &amp; built <br /> by <span>Mohammad Zaid</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
