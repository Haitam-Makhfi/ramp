import Logo from "../assets/imgs/logo.svg";
import { faAngleDown, faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "./Button";
export default function Nav() {
  return (
    <nav className="w-full h-15 bg-white flex justify-between items-center px-3 sticky top-0 z-20">
      <img src={Logo} alt="ramp logo" />
      <ul
        id="navLinks"
        className=" hidden md:flex gap-5 text-[13.56px] text-[#1f1f1f]"
      >
        <li>
          Products
          <FontAwesomeIcon icon={faAngleDown} />
        </li>
        <li>
          Solutions
          <FontAwesomeIcon icon={faAngleDown} />
        </li>
        <li>Customers</li>
        <li>
          Resources
          <FontAwesomeIcon icon={faAngleDown} />
        </li>
        <li>Pricing</li>
      </ul>
      <div id="navButoons" className="flex gap-3 text-xs">
        <button className="px-5 py-2 bg-[rgba(31,31,31,0.05)] rounded">
          Sign in
        </button>
        <button className="px-3 py-2 bg-[rgba(31,31,31,0.05)] rounded md:hidden">
          <FontAwesomeIcon icon={faBars} />
        </button>
        <Button isPrimary={true} className="hidden md:block">
          <span className="text-[#1f1f1f] font-inter">See a demo</span>
        </Button>
      </div>
    </nav>
  );
}
