import type { PropsWithChildren } from "react";
interface BrandContainerProps {
  className?: string;
}
export default function BrandContainer({
  className,
  children,
}: PropsWithChildren<BrandContainerProps>) {
  return <div className={"brand-container " + className}>{children}</div>;
}
