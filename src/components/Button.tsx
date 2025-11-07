import { useRef, type PropsWithChildren } from "react";
interface ButtonProps {
  width?: string;
  className?: string;
  isPrimary: boolean;
}
export default function Button({
  width,
  isPrimary,
  className,
  children,
}: PropsWithChildren<ButtonProps>) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <button
      className={
        `${isPrimary ? "bg-secondary text-primary" : "bg-primary text-white"} ${
          width === "full" ? "w-full" : null
        } font-inter-light px-4 rounded cursor-pointer` +
        (className ? ` ${className}` : "")
      }
      ref={buttonRef}
    >
      <span className="opacity-90">{children}</span>
    </button>
  );
}
