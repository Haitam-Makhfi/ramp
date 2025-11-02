export default function headerCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="headerCardContainer" className="flex flex-col gap-4 items-center">
      <div className="box w-4 h-4 bg-secondary rounded-md"></div>
      {children}
    </div>
  );
}
