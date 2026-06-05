import { RefreshCw, Clock } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import { platforms } from '../data/platforms';
import Sidebar from '../components/Sidebar';
import NewsList from '../components/NewsList';

export default function HomePage() {
  const { news, loading, error, refresh, lastUpdated } = useNews();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#222]">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-white font-bold text-2xl">热门资讯</h1>
                <p className="text-[#666] text-sm mt-0.5">聚合全网热点，一页尽览</p>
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

          {/* News by Platform */}
          <div className="space-y-8">
            {platforms.map(platform => {
              const items = news.get(platform.id) || [];
              return (
                <NewsList
                  key={platform.id}
                  platform={platform}
                  items={items}
                  loading={loading && items.length === 0}
                  onRefresh={refresh}
                  lastUpdated={items.length > 0 ? lastUpdated : null}
                />
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-[#222]">
          <p className="text-[#444] text-sm text-center">
            60s 热门资讯聚合 · 数据仅供娱乐参考
          </p>
        </footer>
      </main>
    </div>
  );
}
