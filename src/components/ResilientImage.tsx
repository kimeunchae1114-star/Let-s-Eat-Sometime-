import {useState} from 'react';
import {Utensils} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Campus moment',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-peach-100 via-cream-100 to-peach-200 text-espresso-700 p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center mb-2 shadow-xs">
          <Utensils className="w-6 h-6 text-coral-600" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium text-espresso-700 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
