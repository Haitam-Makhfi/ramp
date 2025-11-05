import VideoContainer from "./VideoContainer.tsx";
import interview1 from "../assets/videos/inteview1.mp4";
import interview2 from "../assets/videos/interview2.mp4";
import interview3 from "../assets/videos/interview3.mp4";

export default function VideoSlider() {
  return (
    <div id="videoSlider" className="flex flex-col items-center">
      <h3 className="text-[33px]/[36px]">
        Trusted by innovators and industry leaders
      </h3>
      <div className="w-full container flex gap-6 mt-8 overflow-x-auto pb-6 ">
        <VideoContainer src={interview2} />
        <VideoContainer src={interview1} />
        <VideoContainer src={interview3} />
      </div>
    </div>
  );
}
