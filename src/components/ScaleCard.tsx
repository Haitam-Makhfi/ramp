export default function ScaleCard({
  children,
}: {
  children?: React.ReactNode[];
}) {
  return <div className="scale-card w-full sm:max-w-74">{children}</div>;
}
