import { useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image?: string;
  title?: string;
  description?: string;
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
          <img src={props.image} alt={props.alt || "Portfolio project"} loading="lazy" />
        ) : (
          <div className="work-card-body">
            <span className="work-card-kicker">Source repository</span>
            <strong>{props.title || props.alt}</strong>
            {props.description && <p>{props.description}</p>}
          </div>
        )}
        {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
      </a>
    </div>
  );
};

export default WorkImage;
