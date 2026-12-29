import {useState} from 'react';
import {CarFront} from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  style?: React.CSSProperties;
}

export function StudioImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  style,
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={style}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 border border-[#F4F1EA]/15 bg-[#181A1E] px-6 text-center ${className}`}
      >
        <CarFront className="h-9 w-9 text-[#FF5A1F]" strokeWidth={1.5} />
        <span className="max-w-xs text-xs font-medium text-[#B0ABA2]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      style={style}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
