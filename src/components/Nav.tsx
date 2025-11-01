import Logo from "../assets/imgs/logo.svg";
import Button from "./Button";
export default function Nav() {
  return (
    <nav className="w-screen h-15 bg-white">
      <img src={Logo} alt="ramp logo" />
      <div id="navButoons">
        <Button isPrimary={true}>Get started</Button>
      </div>
    </nav>
  );
}
