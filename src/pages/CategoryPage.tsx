import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import { useState } from 'react';
import { getApisByCategory, categories } from '../data/apis';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = categories.find(c => c.id === categoryId);
  const apis = categoryId ? getApisByCategory(categoryId) : [];
  const [searchValue, setSearchValue] = useState('');
  
  const filteredApis = searchValue.trim()
    ? apis.filter(api => 
        api.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        api.description.toLowerCase().includes(searchValue.toLowerCase())
      )
    : apis;

  if (!category) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">分类未找到</h1>
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">返回首页</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center text-slate-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5 mr-1" />
                返回
              </Link>
              <span className="text-slate-600">|</span>
              <h1 className="text-xl font-bold text-white">{category.name}</h1>
              <span className="text-slate-400 text-sm">({apis.length} 个接口)</span>
            </div>
            
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜索..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>
      </header>

      {/* API List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredApis.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredApis.map(api => (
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
                </div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-400 transition-colors">{api.name}</h3>
                <p className="text-slate-400 text-sm line-clamp-2">{api.description}</p>
                <code className="text-xs text-slate-500 mt-3 block font-mono">{api.path}</code>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-slate-400">未找到匹配的API</p>
          </div>
        )}
      </main>
    </div>
  );
}
