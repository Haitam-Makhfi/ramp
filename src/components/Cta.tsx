import Form from "./Form";
export default function Cta() {
  return (
    <section id="callToAction" className="py-10">
      <span className="text-[18.59px] block w-[15ch] text-center m-auto mb-6">
        Time is money. Save both.
      </span>
      <div className="standard-container flex flex-col gap-3 max-w-100">
        <Form />
        <p className="mt-2 mx-auto font-inter-light text-center text-[12px] text-primary/60">
          No personal credit checks or founder guarantee.
        </p>
      </div>
    </section>
  );
}
