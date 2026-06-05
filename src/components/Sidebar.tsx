import { Link, useLocation } from 'react-router-dom';
import { 
  Clock, Flame, Brain, Video, Search, Newspaper, 
  Globe, Bookmark, Code, Sparkles, Menu, X 
} from 'lucide-react';
import { platforms } from '../data/platforms';
import { useState } from 'react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Clock, Flame, Brain, Video, Search, Newspaper, Globe, Bookmark, Code, Sparkles
};

export default function Sidebar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#1a1a1a] rounded-lg border border-[#333]"
      >
        {mobileOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#0f0f0f] border-r border-[#222]
        transform transition-transform duration-300 overflow-y-auto
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-5">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 mb-8" onClick={() => setMobileOpen(false)}>
            <div className="w-10 h-10 bg-gradient-to-br from-[#00d4aa] to-[#00a388] rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-lg block">60s</span>
              <span className="text-[#666] text-xs">热门资讯聚合</span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="space-y-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive('/') && location.pathname === '/'
                  ? 'bg-[#00d4aa]/10 text-[#00d4aa]'
                  : 'text-[#888] hover:bg-[#1a1a1a] hover:text-white'
              }`}
            >
              <Flame className="w-5 h-5" />
              <span className="font-medium">全部热门</span>
            </Link>

            <div className="pt-4 pb-2">
              <span className="text-[#444] text-xs uppercase tracking-wider px-3">平台</span>
            </div>

            {platforms.map(platform => {
              const Icon = iconMap[platform.icon] || Flame;
              return (
                <Link
                  key={platform.id}
                  to={`/platform/${platform.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                    isActive(`/platform/${platform.id}`)
                      ? 'bg-[#1a1a1a] text-white'
                      : 'text-[#888] hover:bg-[#1a1a1a] hover:text-white'
                  }`}
                >
                  <div 
                    className="w-5 h-5 rounded flex items-center justify-center"
                    style={{ backgroundColor: `${platform.color}20`, color: platform.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-medium">{platform.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-[#222]">
          <p className="text-[#444] text-xs">
            数据来源：各大平台公开热搜<br />
            更新时间：5分钟刷新
          </p>
        </div>
      </aside>

      {/* Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
