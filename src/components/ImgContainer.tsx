import type { PropsWithChildren } from "react";

interface ImgContainerProps {
  src: string;
  className?: string;
}
export default function ImgContainer({
  src,
  className,
  children,
}: PropsWithChildren<ImgContainerProps>) {
  return (
    <div
      className={"img-container " + className}
      style={{ backgroundImage: `url(${src})` }}
    >
      {children}
    </div>
  );
}
