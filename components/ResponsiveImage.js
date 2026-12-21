import sets from "../model/image-sets.json";

// Match Next's fill layout, but use real files in the static export.
const fillStyle = { position: "absolute", inset: 0, width: "100%", height: "100%" };

export default function ResponsiveImage({
  src,
  alt,
  sizes,
  fill = false,
  priority = false,
  ...props
}) {
  return (
    <img
      alt={alt}
      style={fill ? fillStyle : undefined}
      {...props}
      loading={priority ? "eager" : "lazy"}
      fetchpriority={priority ? "high" : "low"}
      decoding="async"
      sizes={sizes}
      srcSet={sets[src]}
      src={src}
    />
  );
}
