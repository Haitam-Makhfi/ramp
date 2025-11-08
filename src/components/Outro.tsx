import img1 from "../assets/imgs/outoImg1.png";
import img2 from "../assets/imgs/outroImg2.png";
import ImgContainer from "./ImgContainer";
export default function Outro() {
  return (
    <section id="outro" className="bg-[#EFEEEB] pt-20 overflow-hidden">
      <div
        id="outroContent"
        className="standard-container flex flex-col items-center"
      >
        <h3 className="text-[34px]/[36px] w-[15ch]">
          Modern finance teams run on Ramp
        </h3>
        <p className="mt-4 mb-6">
          See how 25k+ teams are building healthier businesses.
        </p>
        <span className="text-[15px]">
          View all customer stories
          <svg
            className="inline"
            width="7"
            height="12"
            viewBox="0 0 7 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.5625 0.5625L5.81254 5.8125L0.5625 11.0625"
              stroke="#2E2E27"
              stroke-width="1.125"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>
      <div id="outriImgSlider" className="w-full overflow-x-auto">
        <div
          id="outroImgContainer"
          className="pt-10 pb-15 w-max relative left-1/2 -translate-x-[158px] flex gap-4"
        >
          <ImgContainer src={img1} />
          <ImgContainer src={img2} />
        </div>
      </div>
    </section>
  );
}
