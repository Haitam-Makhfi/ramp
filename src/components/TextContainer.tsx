import { type ReactElement } from "react";
export default function TextContainer({
  children,
}: {
  children?: ReactElement[];
}) {
  return (
    <article className="flex flex-col items-center standard-container">
      {children}
    </article>
  );
}
