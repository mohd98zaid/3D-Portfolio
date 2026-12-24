import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>GenAI portfolio</h2>
            <h1>
              Mohammad
              <br />
              <span>Zaid</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>GenAI Engineer &amp;</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Architect</div>
              <div className="landing-h2-2">Agentic AI</div>
              <div className="landing-h2-3">LLM Engineer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
