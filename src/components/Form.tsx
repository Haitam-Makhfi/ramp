import Button from "./Button";
export default function Form() {
  return (
    <div className="w-full md:flex md:items-center md:justify-between md:px-[3px] md:rounded md:bg-[rgba(255,255,255,0.4)]">
      <input
        type="text"
        placeholder="What's your work email?"
        className="w-full h-13 bg-[rgba(255,255,255,0.4)] md:bg-transparent text-left rounded md:rounded-none mb-2 md:mb-0 placeholder:text-primary placeholder:text-13 placeholder:font-inter-light placeholder:text-center md:placeholder:text-left focus:outline-0 px-3"
      />
      <Button
        isPrimary={true}
        width="full"
        className="h-13 md:h-[46px] w-full md:w-max text-nowrap"
      >
        Get started
      </Button>
    </div>
  );
}
