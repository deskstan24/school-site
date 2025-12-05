import { useRef } from "react";
import "./VideoPlayer.css";
import campus_vid from "../../assets/campus-vid.mp4";

const VideoPlayer = ({ playState, setPlayState }) => {
  const player = useRef(null);

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  };

  return (
    <div
      className={`video-player ${playState ? "" : "hide-video"}`}
      ref={player}
      onClick={closePlayer}
    >
      <video src={campus_vid} autoPlay muted controls></video>
    </div>
  );
};

export default VideoPlayer;
