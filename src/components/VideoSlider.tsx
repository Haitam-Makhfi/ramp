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
      <div id="videoWrapper" className="w-full mt-16 container overflow-x-auto">
        <div
          ref={videoRapperRef}
          className="w-max grid grid-cols-3 gap-2 sm:gap-10 pb-6 relative left-1/2 -translate-x-1/2"
          style={{}}
        >
          <VideoContainer src={interview1}>
            <p className="sm:max-w-full sm:text-left text-primary text-[17px]/[22px]">
              “I’ve heard a lot of positive feedback from new team members about
              their experience onboarding with Ramp. They are invited to the
              platform and on that same day, they get a card and they’re able to
              start their work.”
            </p>
            <span className="block mt-3 sm:mt-8 text-[15px] text-primary/80">
              Sheila Ellis, Controller
            </span>
          </VideoContainer>
          <VideoContainer src={interview3}>
            <p className="sm:max-w-full sm:text-left text-primary text-[17px]/[22px]">
              “I’ve heard a lot of positive feedback from new team members about
              their experience onboarding with Ramp. They are invited to the
              platform and on that same day, they get a card and they’re able to
              start their work.”
            </p>
            <span className="block mt-3 sm:mt-8 text-[15px] text-primary/80">
              Sheila Ellis, Controller
            </span>
          </VideoContainer>
          <VideoContainer src={interview2}>
            <p className="sm:max-w-full sm:text-left text-primary text-[17px]/[22px]">
              “I’ve heard a lot of positive feedback from new team members about
              their experience onboarding with Ramp. They are invited to the
              platform and on that same day, they get a card and they’re able to
              start their work.”
            </p>
            <span className="block mt-3 sm:mt-8 text-[15px] text-primary/80">
              Sheila Ellis, Controller
            </span>
          </VideoContainer>
        </div>
      </div>
    </div>
  );
}
