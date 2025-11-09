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
    <article className="max-w-84 flex flex-col items-center">
      <div
        className={
          `relative cursor-pointer shrink-0 rounded-lg overflow-hidden` +
          (className ? ` ${className}` : "")
        }
      >
        <video
          src={src}
          className="w-full"
          autoPlay
          muted
          playsInline
          loop
        ></video>
        <PlaySvg className="absolute bottom-0 left-0" />
      </div>
      <div className="VCC">
        {children}
        <Button isPrimary={false} className="text-sm h-11">
          Read customer story
        </Button>
      </div>
    </article>
  );
}
