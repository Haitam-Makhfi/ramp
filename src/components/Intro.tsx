import logo1 from "../assets/imgs/Eventbrite.png";
import logo2 from "../assets/imgs/shopify.png";
import logo3 from "../assets/imgs/Anduril.png";
import logo4 from "../assets/imgs/Discord.png";
import logo5 from "../assets/imgs/Barrry.png";
import logo6 from "../assets/imgs/Poshmark.png";
import HeaderCard from "./HeaderCard.tsx";
import SlidesCard from "./SlidesCard.tsx";
import BankCard from "./BankCard.tsx";
import expence from "../assets/imgs/expence.png";
import travel from "../assets/imgs/homepage-policy.png";
import AccountingAuto from "../assets/imgs/AccountingAuto.png";
import autoApprovals from "../assets/imgs/autoApprovals.png";
import ProcurementSvg from "./ProcurementSvg.tsx";
import VideoSlider from "./VideoSlider.tsx";
export default function Intro() {
  return (
    <section className="mb-15">
      <div className="w-[min(100%-40px,70rem)] mx-auto">
        <h3 className="text-center font-inter-bold md:hidden">
          Trusted by innovators and industry leaders
        </h3>
        <div
          id="logoGalery"
          className="grid grid-cols-3 gap-y-10 gap-x-6 justify-items-center mt-8 mb-30 md:grid-cols-6 md:hidden"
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
        <div
          id="introGrid"
          className="mt-15 mb-22 grid grid-cols-1 grid-rows-1 lg:auto-rows-[22rem] auto-rows-auto sm:grid-cols-2 md:grid-cols-3 gap-2"
        >
          <SlidesCard />
          <div className="Intro-Card pb-6 px-8">
            <div className="Intro-CC">
              <h3>Global corporate card</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Control your spend globally with unlimited cards and full
                visibility.
              </p>
            </div>
            <BankCard />
          </div>
          <div className="Intro-Card justify-between">
            <div className="Intro-CC mb-8 sm:mb-0">
              <h3>Expense management</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Automate expense reporting and control employee expenses at
                scale.
              </p>
            </div>
            <img src={expence} alt="cellphone img" className="w-full" />
          </div>
          <div className="Intro-Card">
            <div className="Intro-CC mb-8">
              <h3>Travel</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Build custom travel policies and manage bookings in Ramp’s
                platform.
              </p>
            </div>
            <img src={travel} alt="flight schedule img" className="w-full" />
          </div>
          <div className="Intro-Card pb-26 sm:pb-0">
            <div className="Intro-CC">
              <h3>Accounting automation</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Stay compliant, eliminate errors, and close your books faster.
              </p>
            </div>
            <img src={AccountingAuto} alt="automation example img" />
          </div>
          <div className="Intro-Card  justify-between">
            <div className="Intro-CC justify-between pb-10 md:pb-0">
              <h3>Accounts payable</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Pay bills faster with automated approvals, anywhere you spend.
              </p>
            </div>
            <img
              src={autoApprovals}
              alt="automation example img"
              className="block -translate-x-6"
            />
          </div>
          <div className="Intro-Card pb-15 px-4 sm:pb-0">
            <div className="Intro-CC">
              <h3>Procurement</h3>
              <p className="w-[30ch] text-[13px] mt-2">
                Centralize intake and get early spend visibility with an
                automated procurement experience. 
              </p>
            </div>
            <ProcurementSvg />
          </div>
        </div>
      </div>
      <VideoSlider />
    </section>
  );
}
