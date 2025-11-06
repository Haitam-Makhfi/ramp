import VideoContainer from "./VideoContainer.tsx";
import interview1 from "../assets/videos/inteview1.mp4";
import interview2 from "../assets/videos/interview2.mp4";
import interview3 from "../assets/videos/interview3.mp4";
import { useRef } from "react";

export default function VideoSlider() {
  const videoRapperRef = useRef<HTMLDivElement>(null);
  return (
    <div id="videoSlider" className="flex flex-col items-center">
      <h3 className="text-[33px]/[36px]">
        Trusted by innovators and industry leaders
      </h3>
      <div id="videoWrapper" className="w-full container overflow-hidden">
        <div
          ref={videoRapperRef}
          className="w-max flex gap-2 mt-8 pb-6 relative left-1/2 -translate-x-1/2"
          style={{}}
        >
          <VideoContainer src={interview2} />
          <VideoContainer src={interview1} />
          <VideoContainer src={interview3} />
        </div>
      </div>
    </div>
  );
}
