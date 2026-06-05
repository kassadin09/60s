import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Wrench, Coffee, Gamepad2, Database, ChevronRight } from 'lucide-react';
import { categories, apiEndpoints, searchApis } from '../data/apis';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Wrench,
  Coffee,
  Gamepad2,
  Database,
};

export default function HomePage() {
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState<typeof apiEndpoints>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (value: string) => {
    setSearchValue(value);
    if (value.trim()) {
      const results = searchApis(value);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const popularApis = apiEndpoints.slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">60s</span>
              </div>
              <span className="text-white text-xl font-bold">API Docs</span>
            </Link>
            
            {/* Search */}
            <div className="relative flex-1 max-w-xl mx-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="搜索API..."
                  value={searchValue}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => searchValue && setShowResults(true)}
                  onBlur={() => setTimeout(() => setShowResults(false), 200)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>
              
              {/* Search Results */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-600 rounded-xl overflow-hidden shadow-2xl">
                  {searchResults.map(api => (
                    <Link
                      key={api.id}
                      to={`/docs/${api.category}/${api.id}`}
                      className="flex items-center justify-between px-4 py-3 hover:bg-slate-700/50 transition-colors"
                    >
                      <div>
                        <div className="text-white font-medium">{api.name}</div>
                        <div className="text-slate-400 text-sm">{api.description}</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-500" />
                    </Link>
                  ))}
                </div>
              )}
              
              {showResults && searchResults.length === 0 && searchValue && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-600 rounded-xl p-4 shadow-2xl">
                  <p className="text-slate-400 text-center">未找到相关API</p>
                </div>
              )}
            </div>
            
            <div className="text-slate-400 text-sm">
              {apiEndpoints.length} 个接口
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0iIzY2NisiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              60s <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">API</span> 文档中心
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              简洁易用的API集合，提供资讯、工具、生活、娱乐等全方位服务
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Link
                to={`/docs/news/60s`}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:scale-105"
              >
                开始使用
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-slate-700/50 text-white font-semibold rounded-xl border border-slate-600 hover:bg-slate-700 transition-all"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">API 分类</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map(category => {
              const Icon = iconMap[category.icon] || TrendingUp;
              const count = apiEndpoints.filter(api => api.category === category.id).length;
              return (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="group bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-slate-400 text-sm">{count} 个接口</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular APIs */}
      <section className="py-16 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">热门 API</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularApis.map(api => (
              <Link
                key={api.id}
                to={`/docs/${api.category}/${api.id}`}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-cyan-500/50 hover:bg-slate-800 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-md ${
                    api.method === 'GET' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {api.method}
                  </span>
                  <span className="text-xs text-slate-500">{api.categoryName}</span>
                </div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors">{api.name}</h3>
                <p className="text-slate-400 text-sm line-clamp-2">{api.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/category/news"
              className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              查看全部API <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            60s API © 2024 · 基于 Deno/Node.js 构建
          </p>
        </div>
      </footer>
    </div>
  );
}
