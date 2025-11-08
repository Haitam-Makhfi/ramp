interface ImgContainerProps {
  src: string;
}
export default function ImgContainer({ src }: ImgContainerProps) {
  return (
    <div
      className="img-container"
      style={{ backgroundImage: `url(${src})` }}
    ></div>
  );
}
