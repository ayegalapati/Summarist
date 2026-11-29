// A grey shimmering block. Compose these into page-shaped loading states.
export default function Skeleton({
  width = "100%",
  height,
  radius = 4,
  style,
}: {
  width?: string | number;
  height: string | number;
  radius?: number;
  style?: React.CSSProperties;
}) {
  return <div className="skeleton" style={{ width, height, borderRadius: radius, ...style }} />;
}