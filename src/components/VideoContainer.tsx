import PlaySvg from "./PlaySvg";
export default function VideoContainer({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <div
      className={
        `w-84 relative cursor-pointer shrink-0 rounded-lg overflow-hidden` +
        (className ? ` ${className}` : "")
      }
    >
      <video src={src} className="w-full"></video>
      <PlaySvg className="absolute bottom-0 left-0" />
    </div>
  );
}
