import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

interface TopRatedBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  showStats?: boolean;
  className?: string;
}

export const TopRatedBadge: React.FC<TopRatedBadgeProps> = ({
  size = 'md',
  showStats = false,
  className = '',
}) => {
  if (size === 'sm') {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gradient-to-r from-[#FFF6D6] via-[#FDE68A] to-[#FCD34D] border border-[#171717] shadow-[2px_2px_0px_#171717] ${className}`}
        title="Top Rated Freelancer · 4+ Years Experience · 50+ Freelance Platform Projects · 100+ Direct Projects"
      >
        <Star className="w-3 h-3 text-[#92400E] fill-[#D97706] shrink-0" />
        <span className="text-[11px] font-extrabold tracking-wider text-[#171717] uppercase whitespace-nowrap">
          TOP RATED FREELANCER
        </span>
      </div>
    );
  }

  if (size === 'lg') {
    return (
      <div className={`flex flex-col items-start gap-2.5 ${className}`}>
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A] to-[#FBBF24] border-2 border-[#171717] shadow-[3px_3px_0px_#171717]">
          <Star className="w-4 h-4 text-[#92400E] fill-[#D97706] shrink-0" />
          <span className="text-xs font-extrabold tracking-[0.14em] text-[#171717] uppercase whitespace-nowrap">
            TOP RATED FREELANCER
          </span>
        </div>

        {showStats && (
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#171717]/85 font-semibold">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
              <span>4+ Years Experience</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#171717]/35">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
              <span>50+ Freelance Platform Projects</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#171717]/35">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
              <span>100+ Direct Projects</span>
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A] to-[#FCD34D] border border-[#171717] shadow-[2px_2px_0px_#171717] ${className}`}
      title="Top Rated Freelancer: 4+ Years Exp · 50+ Freelance Projects · 100+ Direct Projects"
    >
      <Star className="w-3.5 h-3.5 text-[#92400E] fill-[#D97706] shrink-0" />
      <span className="text-xs font-extrabold tracking-wider text-[#171717] uppercase whitespace-nowrap">
        TOP RATED FREELANCER
      </span>
    </div>
  );
};
