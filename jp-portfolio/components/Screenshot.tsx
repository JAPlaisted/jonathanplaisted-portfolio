export default function Screenshot({ src, alt, className = "shot" }: { src?: string; alt: string; className?: string }) {
  if (src) {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }
  return (
    <div className={className} role="img" aria-label={`${alt} (coming soon)`}>
      {alt}
    </div>
  );
}
