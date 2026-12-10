
const fallbackImage =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800';

export default function Image({
  src,
  alt = 'Beautiful house',
  className = '',
  ...props
}) {
  return (
    <img
      src={src || fallbackImage}
      alt={alt}
      className={`object-cover ${className}`}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallbackImage;
      }}
      {...props}
    />
  );
}
