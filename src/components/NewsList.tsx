import { RefreshCw, Clock, AlertCircle } from 'lucide-react';
import { NewsItem, Platform } from '../types';
import NewsCard from './NewsCard';

interface NewsListProps {
  platform: Platform;
  items: NewsItem[];
  loading?: boolean;
  onRefresh?: () => void;
  lastUpdated?: Date | null;
}

export default function NewsList({ platform, items, loading, onRefresh, lastUpdated }: NewsListProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <section className="mb-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: platform.color }}
          />
          <h2 className="text-white font-bold text-lg">{platform.name}</h2>
          <span className="text-[#666] text-sm">({items.length}条)</span>
        </div>
        
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-[#444] text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatTime(lastUpdated)}
            </span>
          )}
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="p-2 text-[#666] hover:text-white hover:bg-[#222] rounded-lg transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.slice(0, 15).map(item => (
            <NewsCard key={item.id} item={item} platform={platform} />
          ))}
        </div>
      ) : (
        <div className="bg-[#141414] border border-[#222] rounded-xl p-8 text-center">
          {loading ? (
            <div className="flex items-center justify-center gap-2 text-[#666]">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>加载中...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 text-[#666]">
              <AlertCircle className="w-5 h-5" />
              <span>暂无数据</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
