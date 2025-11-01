import Nav from "./Nav";
import Button from "./Button";
import heroImg from "../assets/imgs/heroImg.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
export default function Header() {
  return (
    <header className="w-screen bg-[#17332D] text-primary font-inter">
      <Nav />
      <div
        id="headerContent"
        className="flex flex-col items-center mt-15 max-w-90 mx-auto"
      >
        <h1 className="text-white text-[42px]/[44px] text-center">
          Spending made smarter
        </h1>
        <p className="text-[rgba(255,255,255,0.8)] text-13 text-center min-w-[31ch] mt-4">
          Easy-to-use cards, spend limits, approval flows, vendor payments, and
          more — plus an average savings of 5%
        </p>
        <span className="my-6 text-sm text-white">
          Why Ramp
          <FontAwesomeIcon icon={faAngleRight} />
        </span>
        <input
          type="text"
          placeholder="What's your work email?"
          className="w-full h-13 bg-[rgba(255,255,255,0.4)] text-center rounded mb-2 placeholder:text-primary placeholder:text-13 placeholder:font-inter-light"
        />
        <Button isPrimary={true} width="full">
          Get started
        </Button>
        <p className="w-[30ch] mt-2 font-inter-light text-center text-[12px] text-[rgba(255,255,255,0.6)]">
          No personal credit checks or founder guarantee.
        </p>
      </div>
      <img src={heroImg} alt="" className="mt-15 ml-auto" />
    </header>
  );
}
