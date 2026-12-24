import { useEffect, useRef, useCallback } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const handlersRef = useRef<Map<HTMLDivElement, () => void>>(new Map());

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  const handleClick = useCallback((container: HTMLDivElement) => {
    container.classList.toggle("what-content-active");
    container.classList.remove("what-sibling");
    if (container.parentElement) {
      const siblings = Array.from(container.parentElement.children);
      siblings.forEach((sibling) => {
        if (sibling !== container) {
          sibling.classList.remove("what-content-active");
          sibling.classList.toggle("what-sibling");
        }
      });
    }
  }, []);

  useEffect(() => {
    const handlers = handlersRef.current;
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          const handler = () => handleClick(container);
          handlers.set(container, handler);
          container.addEventListener("click", handler);
        }
      });
    }
    return () => {
      handlers.forEach((handler, container) => {
        container.removeEventListener("click", handler);
      });
      handlers.clear();
    };
  }, [handleClick]);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">hat</span>
          <div>
            I<span className="do-h2"> do</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>GenAI &amp; LLM systems</h3>
              <h4>Production AI pipelines</h4>
              <p>
                End-to-end LLM applications covering RAG pipelines, LangGraph multi-agent workflows, MCP integrations, LLM evaluation, and legacy code modernization.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">LangChain / LangGraph / LangSmith</div>
                <div className="what-tags">Claude / OpenAI / Azure OpenAI</div>
                <div className="what-tags">RAG &amp; FAISS / Chroma / Pinecone</div>
                <div className="what-tags">Multi-agent systems &amp; MCP</div>
                <div className="what-tags">LLM evaluation &amp; judges</div>
                <div className="what-tags">LoRA / QLoRA fine-tuning</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>Build &amp; ship</h3>
              <h4>Full-stack GenAI products</h4>
              <p>
                Containerized FastAPI services, streaming data pipelines, and Microsoft Copilot assistants deployed on Azure, AWS, and GCP with CI/CD and monitoring.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python / FastAPI / SQL / KDB+/q</div>
                <div className="what-tags">PostgreSQL / TimescaleDB / Redis / Kafka</div>
                <div className="what-tags">Docker / Kubernetes / Terraform</div>
                <div className="what-tags">Azure / AWS Bedrock / GCP AI</div>
                <div className="what-tags">Copilot Studio / Power Automate</div>
                <div className="what-tags">CI/CD / Git / Playwright</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
