import PlaySvg from "./PlaySvg";
import Button from "./Button";
export default function VideoContainer({
  src,
  className,
  children,
}: {
  src: string;
  className?: string;
  children?: React.ReactNode[];
}) {
  return (
    <article className="max-w-84 sm:max-w-215 flex flex-col items-center sm:items-start">
      <div
        className={
          `relative cursor-pointer shrink-0 rounded-lg overflow-hidden w-full grow` +
          (className ? ` ${className}` : "")
        }
      >
        <video
          src={src}
          className="w-full h-84 sm:h-auto object-cover block"
          autoPlay
          muted
          playsInline
          loop
        ></video>
        <PlaySvg className="absolute bottom-4 left-4" />
      </div>
      <div
        id="VCC"
        className="sm:w-full mt-6 grid grid-cols-[1fr_auto] gap-y-3 justify-items-center sm:justify-items-start text-center"
      >
        <div className="col-span-2 sm:col-span-1 sm:w-full sm:text-left px-6">
          {children}
        </div>
        <Button
          isPrimary={false}
          className="text-sm h-11 w-max col-span-2 sm:col-span-1"
        >
          Read customer story
        </Button>
      </div>
    </article>
  );
}
