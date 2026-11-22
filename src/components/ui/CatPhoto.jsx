import { useState } from 'react';
import { Cat } from 'lucide-react';

export default function CatPhoto({ src, alt, className }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-albita-butter text-albita-navy ${className}`}
      >
        <Cat className="h-12 w-12 mb-2 text-albita-coral" />
        <span className="text-xs font-medium">Foto de {alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
