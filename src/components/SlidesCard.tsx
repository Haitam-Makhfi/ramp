import SvgButton from "./SvgButton";
import slideCardImg from "../assets/imgs/auto-generated-bills.webm.png";
export default function SlidesCard() {
  return (
    <div
      id="slidesCard"
      className="bg-[#E4EBF6] rounded-lg flex flex-col items-center overflow-hidden"
    >
      <div id="slideContent" className="px-6 pt-6 flex flex-col items-center">
        <SvgButton />
        <h3 className="text-4xl/[36px] text-center">
          AI-powered workflows with:{" "}
          <span className="text-[#5683D2]">Automatic bill pay</span>
        </h3>
        <p className="min-w-[32ch] mt-8">
          No more costly errors, manual data entry, or late payments. Ramp
          verifies that every invoice matches the PO, generates the bill, routes
          it for approval, and schedules the payment.
        </p>
      </div>
      <img src={slideCardImg} alt="" />
      <ul
        id="slides"
        className="flex gap-2 font-inter-light text-xs text-white px-2 py-1 w-full bg-primary/40 whitespace-nowrap overflow-x-auto"
      >
        <li className="bg-primary/50 w-max px-4 py-2 rounded-full">
          Automatic bill pay
        </li>
        <li className="bg-primary/50 w-max px-4 py-2 rounded-full">
          Frictionless expenses
        </li>
        <li className="bg-primary/50 w-max px-4 py-2 rounded-full">
          Smarter controls
        </li>
      </ul>
    </div>
  );
}
