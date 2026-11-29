import Image, { type ImageProps } from "next/image";
/** next/image that skips optimisation for SVG placeholders and keeps real photos optimised (AVIF/WebP). */
export default function Photo(props: ImageProps) {
  const svg = typeof props.src === "string" && props.src.endsWith(".svg");
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} unoptimized={svg || props.unoptimized} />;
}
