import Form from "./Form";
export default function Cta() {
  return (
    <section id="callToAction" className="py-13">
      <span className="text-[18.59px] block w-[15ch] text-center m-auto mb-6">
        Time is money. Save both.
      </span>
      <div className="standard-container flex flex-col gap-3">
        {/* <input
          type="text"
          placeholder="What's your work email?"
          className="w-full border border-primary/10 h-14 text-center"
        />
        <Button isPrimary={true} className="h-14">
          Get started
        </Button>
        <p className="text-sm w-[20ch] m-auto">
          No personal credit checks or founder guarantee.
        </p> */}
        <Form />
      </div>
    </section>
  );
}
