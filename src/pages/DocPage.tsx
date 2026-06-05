import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Copy, 
  Check, 
  Play, 
  Loader2,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { getApiById, getApisByCategory, categories, apiEndpoints } from '../data/apis';

export default function DocPage() {
  const { category, apiId } = useParams<{ category: string; apiId: string }>();
  const api = apiId ? getApiById(apiId) : null;
  const categoryApis = category ? getApisByCategory(category) : [];
  const categoryInfo = categories.find(c => c.id === category);
  
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tryLoading, setTryLoading] = useState(false);
  const [tryResult, setTryResult] = useState<string>('');
  const [params, setParams] = useState<Record<string, string>>({});

  useEffect(() => {
    if (api?.params) {
      const defaults: Record<string, string> = {};
      api.params.forEach(p => {
        if (p.default) defaults[p.name] = p.default;
      });
      setParams(defaults);
    }
  }, [api]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTry = async () => {
    if (!api) return;
    
    setTryLoading(true);
    setTryResult('');
    
    try {
      let url = `https://api.60s.com.cn/v2/${api.id}`;
      if (api.params?.length) {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value) queryParams.append(key, value);
        });
        const queryString = queryParams.toString();
        if (queryString) url += `?${queryString}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      setTryResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setTryResult(`请求失败: ${error instanceof Error ? error.message : '未知错误'}`);
    } finally {
      setTryLoading(false);
    }
  };

  if (!api) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">API 未找到</h1>
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">返回首页</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-700">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <ChevronLeft className="w-5 h-5" />
              <span>返回</span>
            </Link>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-white bg-slate-800 rounded-lg"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-slate-800/50 border-r border-slate-700
        transform transition-transform duration-300 lg:transform-none overflow-y-auto
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4">
          <Link to="/" className="flex items-center space-x-3 mb-6 px-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">60s</span>
            </div>
            <span className="text-white font-bold">API Docs</span>
          </Link>

          <div className="mb-6">
            <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-3 px-2">分类</h3>
            <nav className="space-y-1">
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className={`block px-2 py-2 rounded-lg text-sm transition-colors ${
                    category === cat.id 
                      ? 'bg-cyan-500/20 text-cyan-400' 
                      : 'text-slate-300 hover:bg-slate-700/50'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-3 px-2">
              {categoryInfo?.name || '当前分类'}
            </h3>
            <nav className="space-y-1">
              {categoryApis.map(item => (
                <Link
                  key={item.id}
                  to={`/docs/${item.category}/${item.id}`}
                  className={`block px-2 py-2 rounded-lg text-sm transition-colors ${
                    apiId === item.id 
                      ? 'bg-cyan-500/20 text-cyan-400' 
                      : 'text-slate-300 hover:bg-slate-700/50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-0 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Link (Desktop) */}
          <Link 
            to="/" 
            className="hidden lg:flex items-center text-slate-400 hover:text-white mb-6 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            返回首页
          </Link>

          {/* API Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className={`px-3 py-1 text-sm font-medium rounded-lg ${
                api.method === 'GET' 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              }`}>
                {api.method}
              </span>
              <span className="text-slate-400 text-sm">{api.categoryName}</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">{api.name}</h1>
            <p className="text-slate-300 text-lg">{api.description}</p>
          </div>

          {/* Endpoint */}
          <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">接口地址</h2>
            <div className="flex items-center justify-between bg-slate-900 rounded-lg p-4">
              <code className="text-cyan-400 font-mono text-sm break-all">
                https://api.60s.com.cn{api.path}
              </code>
              <button
                onClick={() => handleCopy(`https://api.60s.com.cn${api.path}`)}
                className="ml-4 p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors flex-shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </section>

          {/* Parameters */}
          {api.params && api.params.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">请求参数</h2>
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-800">
                      <tr>
                        <th className="text-left text-slate-400 text-sm font-medium px-6 py-3">参数名</th>
                        <th className="text-left text-slate-400 text-sm font-medium px-6 py-3">类型</th>
                        <th className="text-left text-slate-400 text-sm font-medium px-6 py-3">必填</th>
                        <th className="text-left text-slate-400 text-sm font-medium px-6 py-3">说明</th>
                        <th className="text-left text-slate-400 text-sm font-medium px-6 py-3">默认值</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {api.params.map(param => (
                        <tr key={param.name} className="hover:bg-slate-800/30">
                          <td className="px-6 py-4 text-cyan-400 font-mono text-sm">{param.name}</td>
                          <td className="px-6 py-4 text-slate-300 text-sm">{param.type}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs rounded-md ${
                              param.required 
                                ? 'bg-red-500/20 text-red-400' 
                                : 'bg-slate-600 text-slate-300'
                            }`}>
                              {param.required ? '是' : '否'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-300 text-sm">{param.description}</td>
                          <td className="px-6 py-4 text-slate-400 text-sm font-mono">
                            {param.default || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Response Example */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">响应示例</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-3 bg-slate-800 border-b border-slate-700">
                <span className="text-slate-400 text-sm">JSON</span>
                <button
                  onClick={() => handleCopy(JSON.stringify(api.responseExample, null, 2))}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <pre className="p-6 text-sm text-slate-300 overflow-x-auto">
                <code>{JSON.stringify(api.responseExample, null, 2)}</code>
              </pre>
            </div>
          </section>

          {/* Try It */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">在线试用</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              {api.params && api.params.length > 0 && (
                <div className="mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {api.params.map(param => (
                      <div key={param.name}>
                        <label className="block text-slate-400 text-sm mb-2">
                          {param.name}
                          {param.required && <span className="text-red-400 ml-1">*</span>}
                        </label>
                        <input
                          type="text"
                          value={params[param.name] || ''}
                          onChange={(e) => setParams({ ...params, [param.name]: e.target.value })}
                          placeholder={param.default || param.description}
                          className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <button
                onClick={handleTry}
                disabled={tryLoading}
                className="flex items-center justify-center w-full md:w-auto px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {tryLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    请求中...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    发送请求
                  </>
                )}
              </button>

              {tryResult && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">响应结果</span>
                    <button
                      onClick={() => handleCopy(tryResult)}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="bg-slate-900 border border-slate-700 rounded-lg p-4 text-sm text-slate-300 overflow-x-auto max-h-96">
                    <code>{tryResult}</code>
                  </pre>
                </div>
              )}
            </div>
          </section>

          {/* Links */}
          <section className="flex flex-wrap gap-4 pt-8 border-t border-slate-700">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-slate-400 hover:text-white transition-colors"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </section>
        </div>
      </main>
    </div>
  );
}
