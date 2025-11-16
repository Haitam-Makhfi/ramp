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
        `${
          isPrimary
            ? "bg-secondary text-primary/90"
            : "bg-primary text-white/90"
        } ${
          width === "full" ? "w-full" : null
        } font-inter-light px-4 rounded cursor-pointer` +
        (className ? ` ${className}` : "")
      }
      ref={buttonRef}
    >
      <span>{children}</span>
    </button>
  );
}
