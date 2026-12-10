
import { LoaderCircle } from 'lucide-react';

export default function Spinner({ size = 40, className = '' }) {
  return (
    <div className="flex items-center justify-center p-4">
      <LoaderCircle
        size={size}
        className={`animate-spin text-rose-500 ${className}`}
      />
    </div>
  );
}
