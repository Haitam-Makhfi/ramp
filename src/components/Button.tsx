import { useRef, type PropsWithChildren } from "react";
interface ButtonProps {
  width?: string;
  isPrimary: boolean;
}
export default function Button({
  width,
  isPrimary,
  children,
}: PropsWithChildren<ButtonProps>) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <button
      className={`${
        isPrimary ? "bg-secondary text-primary" : "bg-primary text-white"
      } ${
        width === "full" ? "w-full" : null
      } font-inter-light text-[13px] py-2 px-4 rounded cursor-pointer`}
      ref={buttonRef}
    >
      <p className="opacity-90">{children}</p>
    </button>
  );
}
