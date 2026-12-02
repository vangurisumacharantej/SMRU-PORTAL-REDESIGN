import { Coffee, Cookie, Soup, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import type { CanteenCategory } from '../../types/portal';

const CATEGORY_ICON: Record<Exclude<CanteenCategory, 'All'>, typeof UtensilsCrossed> = {
  'Breakfast & Tiffins': UtensilsCrossed,
  'Meals & Bowls': Soup,
  'Snacks & Chaats': UtensilsCrossed,
  Beverages: Coffee,
  'Bakery & Desserts': Cookie,
};

export function FoodImage({
  src,
  alt,
  category,
  className = '',
}: {
  src: string;
  alt: string;
  category: Exclude<CanteenCategory, 'All'>;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = CATEGORY_ICON[category] ?? UtensilsCrossed;

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-slate-100 to-gold-50 text-brand-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <FallbackIcon className="h-8 w-8 opacity-75" />
        <span className="mt-1.5 px-2 text-center text-[10px] font-medium uppercase tracking-wider text-slate-500">
          {category}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
