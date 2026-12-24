import { useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image?: string;
  title?: string;
  description?: string;
  pipeline?: string[];
  highlights?: string[];
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");

  useEffect(() => {
    return () => {
      if (video) {
        URL.revokeObjectURL(video);
      }
    };
  }, [video]);

  const handleMouseEnter = async () => {
    if (props.video && !video) {
      try {
        const response = await fetch(`/videos/${props.video}`);
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        setVideo(blobUrl);
        setIsVideo(true);
      } catch {
        // Video fetch failed, stay on image
      }
    } else if (props.video) {
      setIsVideo(true);
    }
  };

  return (
    <div className="work-image">
      <a
        className={`work-image-in ${props.image ? "" : "work-card-fallback"}`}
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
        target="_blank"
        rel="noreferrer"
        data-cursor={"disable"}
      >
        {props.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        {props.image ? (
          <img src={props.image} alt={props.alt || "Portfolio project"} loading="lazy" decoding="async" />
        ) : (
          <div className="work-card-body">
            <span className="work-card-kicker">Architecture &amp; repository</span>
            <strong>{props.title || props.alt}</strong>
            {props.pipeline && props.pipeline.length > 0 && (
              <ol className="work-pipeline" aria-label="System pipeline">
                {props.pipeline.map((step, i) => (
                  <li key={step}>
                    <span>{step}</span>
                    {i < props.pipeline!.length - 1 && (
                      <span className="work-pipeline-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
            {props.highlights && props.highlights.length > 0 ? (
              <ul className="work-highlights">
                {props.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              props.description && <p>{props.description}</p>
            )}
          </div>
        )}
        {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
      </a>
    </div>
  );
};

export default WorkImage;
