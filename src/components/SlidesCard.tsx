import SvgButton from "./SvgButton";
import slideCardImg from "../assets/imgs/auto-generated-bills.webm.png";
export default function SlidesCard() {
  return (
    <div
      id="slidesCard"
      className="bg-[#E4EBF6] rounded-lg grid grid-cols-2 grid-rows-[repeat(3, minmax(0, auto))] md:gap-y-15 items-center overflow-hidden sm:col-span-2 md:col-span-3"
    >
      <div
        id="slideContent"
        className="px-6 pt-6 flex flex-col items-center md:items-start col-span-2 md:col-span-1"
      >
        <SvgButton />
        <h3 className="w-[15ch] text-4xl/[36px] text-center md:text-left">
          AI-powered workflows with:{" "}
          <span className="text-[#5683D2]">Automatic bill pay</span>
        </h3>
        <p className="w-[32ch] md:w-full mt-8 md:text-left">
          No more costly errors, manual data entry, or late payments. Ramp
          verifies that every invoice matches the PO, generates the bill, routes
          it for approval, and schedules the payment.
        </p>
      </div>
      <img
        src={slideCardImg}
        alt=""
        className="w-full col-span-2 md:col-span-1 md:row-span-2 block"
      />
      <div
        id="slides"
        className="w-full col-span-2 md:col-span-1 md:px-6 md:pb-6"
      >
        <ul className="flex gap-2 font-inter-light text-xs text-white p-1 w-full md:w-max md:rounded-full bg-primary/40 whitespace-nowrap overflow-x-auto ">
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
    </div>
  );
}
