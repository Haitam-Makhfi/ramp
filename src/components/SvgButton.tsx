import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
export default function SvgButton() {
  return (
    <div className="bg-[#5683D2] md:bg-transparent  text-white px-4 py-2 md:p-0 rounded-full flex justify-center items-center w-max mb-4 cursor-pointer">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <mask
          id="mask0_1_3949"
          className="mask-type-luminance"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="20"
          height="20"
        >
          <path d="M20 0H0V20H20V0Z" className="fill-white md:fill-[#5683D2]" />
        </mask>
        <g>
          <path
            d="M11.9706 12.0572L16.3848 16.4716M3.52844 3.61351L7.9427 8.02789M11.9963 8.00153L16.4106 3.58718M3.55752 16.4395L7.97175 12.0251M16.3102 10.0396H19.0899M0.908203 10.0396H3.68798M9.99834 3.68904V0.90918M9.99834 19.0917V16.3118M7.99438 12.006H12.035V7.96535H7.99438V12.006Z"
            className="stroke-white md:stroke-[#5683D2]"
            stroke-width="1.13643"
            stroke-linecap="round"
          />
        </g>
      </svg>
      <span className="ml-2 md:text-[#5683D2]">Ramp Intelligence</span>
      <FontAwesomeIcon icon={faAngleRight} className="md:text-[#5683D2]" />
    </div>
  );
}
