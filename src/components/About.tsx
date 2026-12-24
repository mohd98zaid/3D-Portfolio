import { portfolioData } from "@/data/portfolioContent";
import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About me</h3>
        <p className="para">
          AI Engineer and GenAI Architect with 5.8+ years at Tata Consultancy Services across Healthcare, BFSI (Capital Markets), and Aviation, including 3.5+ years building Generative AI systems. I build LLM applications end to end: RAG pipelines, LangGraph multi-agent systems, Copilot-based assistants, MCP integrations, LLM evaluation, and FastAPI services on Azure. I lead teams of 3 to 6 engineers from client requirements through production delivery.
        </p>
        <dl className="about-metrics">
          {portfolioData.metrics.map((metric) => (
            <div className="about-metric" key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default About;
