import { useParams, Link } from 'react-router-dom';
import { RefreshCw, Clock, ChevronLeft, AlertCircle } from 'lucide-react';
import { usePlatformNews } from '../hooks/useNews';
import Sidebar from '../components/Sidebar';
import NewsCard from '../components/NewsCard';

export default function PlatformPage() {
  const { platformId } = useParams<{ platformId: string }>();
  const { platform, items, loading, error, refresh, lastUpdated } = usePlatformNews(platformId || '');

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  if (!platform) {
    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        <Sidebar />
        <main className="lg:ml-64 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-white text-2xl mb-4">平台未找到</h1>
            <Link to="/" className="text-[#00d4aa] hover:underline">返回首页</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#222]">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-[#666] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>返回</span>
                </Link>
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: platform.color }}
                />
                <h1 className="text-white font-bold text-xl">{platform.name}</h1>
                <span className="text-[#666] text-sm">({items.length}条)</span>
              </div>
              
              <div className="flex items-center gap-4">
                {lastUpdated && (
                  <div className="flex items-center gap-2 text-[#444] text-sm">
                    <Clock className="w-4 h-4" />
                    <span>更新于 {formatTime(lastUpdated)}</span>
                  </div>
                )}
                <button
                  onClick={() => refresh()}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-[#00d4aa] text-[#0a0a0a] font-medium rounded-lg hover:bg-[#00e4ba] transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  {loading ? '刷新中...' : '刷新'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {error && (
            <div className="mb-6 p-4 bg-[#ff3b30]/10 border border-[#ff3b30]/30 rounded-xl text-[#ff3b30] text-sm">
              {error}
            </div>
          )}

          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {items.map(item => (
                <NewsCard key={item.id} item={item} platform={platform} />
              ))}
            </div>
          ) : (
            <div className="bg-[#141414] border border-[#222] rounded-xl p-12 text-center">
              {loading ? (
                <div className="flex flex-col items-center gap-3 text-[#666]">
                  <RefreshCw className="w-8 h-8 animate-spin" />
                  <span>加载中...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-[#666]">
                  <AlertCircle className="w-8 h-8" />
                  <span>暂无数据</span>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
