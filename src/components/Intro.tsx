import logo1 from "../assets/imgs/Eventbrite.png";
import logo2 from "../assets/imgs/shopify.png";
import logo3 from "../assets/imgs/Anduril.png";
import logo4 from "../assets/imgs/Discord.png";
import logo5 from "../assets/imgs/Barrry.png";
import logo6 from "../assets/imgs/Poshmark.png";
import HeaderCard from "./HeaderCard.tsx";
export default function Intro() {
  return (
    <section>
      <div
        id="introStandardContainer"
        className="w-[min(100%-40px,60rem)] mx-auto"
      >
        <h3 className="text-center font-inter-bold">
          Trusted by innovators and industry leaders
        </h3>
        <div
          id="logoGalery"
          className="grid grid-cols-3 gap-y-10 gap-x-6 justify-items-center mt-8 mb-30 md:grid-cols-6"
        >
          <img src={logo1} alt="Eventbrite Logo" />
          <img src={logo2} alt="Shopify Logo" />
          <img src={logo3} alt="Anduril Logo" />
          <img src={logo4} alt="Discord Logo" />
          <img src={logo5} alt="Barry's Logo" />
          <img src={logo6} alt="Poshmark Logo" />
        </div>
        <HeaderCard>
          <h2>The card is just the start</h2>
          <p>
            Everything you need to control spend and optimize finance
            operations, all on a single platform.
          </p>
        </HeaderCard>
      </div>
    </section>
  );
}
