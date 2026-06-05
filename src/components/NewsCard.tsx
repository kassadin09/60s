import { ExternalLink, TrendingUp, Flame } from 'lucide-react';
import { NewsItem, Platform } from '../types';

interface NewsCardProps {
  item: NewsItem;
  platform: Platform;
}

export default function NewsCard({ item, platform }: NewsCardProps) {
  const isHot = item.rank && item.rank <= 3;

  return (
    <a
      href={item.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-[#141414] border border-[#222] rounded-xl p-4 hover:border-[#333] hover:bg-[#1a1a1a] transition-all duration-200 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Rank & Platform */}
          <div className="flex items-center gap-2 mb-2">
            <span 
              className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold ${
                isHot 
                  ? 'bg-[#ff3b30] text-white' 
                  : 'bg-[#222] text-[#666]'
              }`}
            >
              {item.rank}
            </span>
            <span 
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${platform.color}20`, color: platform.color }}
            >
              {platform.name}
            </span>
          </div>
          
          {/* Title */}
          <h3 className="text-white font-medium leading-snug mb-2 line-clamp-2 group-hover:text-[#00d4aa] transition-colors">
            {item.title}
          </h3>
          
          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-[#666]">
            {item.hot && (
              <span className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" style={{ color: platform.color }} />
                {item.hot}
              </span>
            )}
            {item.time && (
              <span>{item.time}</span>
            )}
          </div>
        </div>

        {/* Arrow */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-4 h-4 text-[#00d4aa]" />
        </div>
      </div>
    </a>
  );
}
