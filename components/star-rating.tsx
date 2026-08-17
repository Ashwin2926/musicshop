import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  size = 14,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className={cn("flex items-center gap-0.5 text-gold-400", className)}>
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) {
          return <Star key={i} size={size} fill="currentColor" strokeWidth={0} />;
        }
        if (i === full && hasHalf) {
          return <StarHalf key={i} size={size} fill="currentColor" strokeWidth={0} />;
        }
        return <Star key={i} size={size} className="text-ink-600" strokeWidth={1.5} />;
      })}
    </div>
  );
}
