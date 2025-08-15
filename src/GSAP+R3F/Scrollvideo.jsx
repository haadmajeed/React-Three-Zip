import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

function ScrollVideo() {
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);

useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  const video = videoRef.current;

  const onLoadedMetadata = () => {
    setDuration(video.duration);
    video.pause();
    video.currentTime = 0;
  };

  video.addEventListener("loadedmetadata", onLoadedMetadata);

  return () => {
    video.removeEventListener("loadedmetadata", onLoadedMetadata);
    ScrollTrigger.killAll();
  };
}, []);

useEffect(() => {
  if (duration === 0) return;  // Wait until duration is set

  const video = videoRef.current;

  const scrollTriggerInstance = ScrollTrigger.create({
    trigger: "#scroll-container",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      video.currentTime = duration * self.progress;
    },
  });

  return () => {
    scrollTriggerInstance.kill();
  };
}, [duration]);


  return (
    <div id="scroll-container" style={{ height: "200vh" }}>
      <video
        ref={videoRef}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm"
        width="600"
        style={{ position: "sticky", top: 0, display: "block", margin: "0 auto" }}
        muted
        playsInline
      />
      <div style={{ height: "150vh" }}></div>
    </div>
  );
}

export default ScrollVideo;
