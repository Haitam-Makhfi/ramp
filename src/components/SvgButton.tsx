import AiSvg from "../assets/imgs/SVG.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
export default function SvgButton() {
  return (
    <div className="bg-[#5683D2] text-white px-4 py-2 rounded-full flex justify-center items-center w-max mb-4 cursor-pointer">
      <img src={AiSvg} alt="AI Icon" />
      <span className="ml-2">Ramp Intelligence</span>
      <FontAwesomeIcon icon={faAngleRight} />
    </div>
  );
}
