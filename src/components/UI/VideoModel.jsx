import React from "react";

const VideoModel = ({ videoShow, setVideoShow }) => {
  return (
    <>
      <div className="video-popup-overlay"></div>
      <div className="video-popup modal-open">
        <div className="video-popup-close" onClick={() => setVideoShow(false)}>
          &#10006;
        </div>
        <iframe
          width="100%"
          height="400"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video player"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
};

export default VideoModel;
