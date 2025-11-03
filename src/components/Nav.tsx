import Logo from "../assets/imgs/logo.svg";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function Nav() {
  return (
    <nav className="w-screen h-15 bg-white flex justify-between items-center px-3 sticky top-0 z-20">
      <img src={Logo} alt="ramp logo" />
      <div id="navButoons" className="flex gap-3 text-xs">
        <button className="px-5 py-2 bg-[rgba(31,31,31,0.05)] rounded">
          Sign in
        </button>
        <button className="px-3 py-2 bg-[rgba(31,31,31,0.05)] rounded">
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>
    </nav>
  );
}
