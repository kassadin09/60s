import { useState, useEffect, useCallback } from 'react';
import { NewsItem, Platform } from '../types';
import { platforms } from '../data/platforms';

const API_BASE = 'https://api.60s.com.cn';

// Mock data for demonstration when API fails
const mockData: Record<string, NewsItem[]> = {
  'weibo': [
    { id: '1', title: '明星官宣新恋情 粉丝祝福刷屏', hot: '500万+', rank: 1, source: 'weibo' },
    { id: '2', title: '某品牌新品发布会现场直击', hot: '320万+', rank: 2, source: 'weibo' },
    { id: '3', title: '网友偶遇明星逛街引围观', hot: '280万+', rank: 3, source: 'weibo' },
    { id: '4', title: '综艺节目最新一期预告曝光', hot: '180万+', rank: 4, source: 'weibo' },
    { id: '5', title: '明星机场穿搭引热议', hot: '150万+', rank: 5, source: 'weibo' },
  ],
  'zhihu': [
    { id: '1', title: '2024年最值得关注的行业有哪些？', hot: '98000', rank: 1, source: 'zhihu' },
    { id: '2', title: '有哪些相见恨晚的效率工具？', hot: '85000', rank: 2, source: 'zhihu' },
    { id: '3', title: '如何判断一个人是否真的爱你？', hot: '72000', rank: 3, source: 'zhihu' },
    { id: '4', title: '有哪些适合在家做的副业？', hot: '65000', rank: 4, source: 'zhihu' },
    { id: '5', title: '如何快速提升自己的认知水平？', hot: '58000', rank: 5, source: 'zhihu' },
  ],
  'douyin': [
    { id: '1', title: '#挑战赛 网友创意视频爆火', hot: '1000万+', rank: 1, source: 'douyin' },
    { id: '2', title: '萌宠合集 看完心情大好', hot: '800万+', rank: 2, source: 'douyin' },
    { id: '3', title: '美食教程 手把手教你做好吃的', hot: '650万+', rank: 3, source: 'douyin' },
    { id: '4', title: '旅游景点推荐 假期好去处', hot: '500万+', rank: 4, source: 'douyin' },
    { id: '5', title: '搞笑集锦 笑到停不下来', hot: '420万+', rank: 5, source: 'douyin' },
  ],
  'baidu': [
    { id: '1', title: '今日热搜第一名', hot: '9500', rank: 1, source: 'baidu' },
    { id: '2', title: '热门搜索话题', hot: '8200', rank: 2, source: 'baidu' },
    { id: '3', title: '网友关注事件', hot: '7800', rank: 3, source: 'baidu' },
    { id: '4', title: '最新热点新闻', hot: '6500', rank: 4, source: 'baidu' },
    { id: '5', title: '今日热门搜索', hot: '5200', rank: 5, source: 'baidu' },
  ],
  'toutiao': [
    { id: '1', title: '重大新闻标题 详细内容...', source: '某某新闻', time: '2小时前', rank: 1, source: 'toutiao' },
    { id: '2', title: '今日热点事件报道', source: '某某日报', time: '3小时前', rank: 2, source: 'toutiao' },
    { id: '3', title: '最新资讯速递', source: '某某快报', time: '4小时前', rank: 3, source: 'toutiao' },
    { id: '4', title: '今日要闻回顾', source: '某某新闻', time: '5小时前', rank: 4, source: 'toutiao' },
    { id: '5', title: '热点新闻解读', source: '某某传媒', time: '6小时前', rank: 5, source: 'toutiao' },
  ],
  'bing': [
    { id: '1', title: 'Bing热门搜索第一', rank: 1, source: 'bing' },
    { id: '2', title: '今日Bing热搜', rank: 2, source: 'bing' },
    { id: '3', title: 'Bing搜索热点', rank: 3, source: 'bing' },
    { id: '4', title: '热门搜索话题', rank: 4, source: 'bing' },
    { id: '5', title: '今日搜索趋势', rank: 5, source: 'bing' },
  ],
  'rednote': [
    { id: '1', title: '小红书热门笔记推荐', hot: '1万+', rank: 1, source: 'rednote' },
    { id: '2', title: '博主分享好物合集', hot: '8000+', rank: 2, source: 'rednote' },
    { id: '3', title: '种草笔记分享', hot: '6500+', rank: 3, source: 'rednote' },
    { id: '4', title: '生活小技巧分享', hot: '5000+', rank: 4, source: 'rednote' },
    { id: '5', title: '热门话题讨论', hot: '4200+', rank: 5, source: 'rednote' },
  ],
  'hacker-news': [
    { id: '1', title: 'Show HN: A new way to build web apps', hot: 256, rank: 1, source: 'hacker-news' },
    { id: '2', title: 'The future of AI programming', hot: 198, rank: 2, source: 'hacker-news' },
    { id: '3', title: 'Why I switched to Rust', hot: 175, rank: 3, source: 'hacker-news' },
    { id: '4', title: 'Web development in 2024', hot: 152, rank: 4, source: 'hacker-news' },
    { id: '5', title: 'New JavaScript features', hot: 128, rank: 5, source: 'hacker-news' },
  ],
  'ai-news': [
    { id: '1', title: 'AI模型最新突破 能力大幅提升', source: 'AI News', time: '1小时前', rank: 1, source: 'ai-news' },
    { id: '2', title: '各大厂商竞相布局AI领域', source: 'AI快讯', time: '2小时前', rank: 2, source: 'ai-news' },
    { id: '3', title: 'AI技术应用场景不断拓展', source: 'AI前沿', time: '3小时前', rank: 3, source: 'ai-news' },
    { id: '4', title: 'AI安全性引发广泛讨论', source: 'AI观察', time: '4小时前', rank: 4, source: 'ai-news' },
    { id: '5', title: 'AI开源生态持续壮大', source: 'AI技术', time: '5小时前', rank: 5, source: 'ai-news' },
  ],
  '60s': [
    { id: '1', title: '科技：AI领域迎来重大突破', rank: 1, source: '60s' },
    { id: '2', title: '经济：新能源汽车销量创新高', rank: 2, source: '60s' },
    { id: '3', title: '国际：联合国召开气候会议', rank: 3, source: '60s' },
    { id: '4', title: '体育：世界杯预选赛进行中', rank: 4, source: '60s' },
    { id: '5', title: '娱乐：热门电影票房大卖', rank: 5, source: '60s' },
  ],
};

interface UseNewsResult {
  news: Map<string, NewsItem[]>;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  lastUpdated: Date | null;
}

const transformWeiboData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { word?: string; raw_hot?: string; num?: number }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `weibo-${index}`,
      title: item.word || '',
      hot: item.raw_hot || item.num,
      rank: index + 1,
      source: 'weibo',
    }));
  } catch {
    return [];
  }
};

const transformZhihuData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { title?: string; hot?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `zhihu-${index}`,
      title: item.title || '',
      hot: item.hot,
      rank: index + 1,
      source: 'zhihu',
    }));
  } catch {
    return [];
  }
};

const transformDouyinData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { word?: string; hot?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `douyin-${index}`,
      title: item.word || '',
      hot: item.hot,
      rank: index + 1,
      source: 'douyin',
    }));
  } catch {
    return [];
  }
};

const transformBaiduData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { keyword?: string; index?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `baidu-${index}`,
      title: item.keyword || '',
      hot: item.index,
      rank: index + 1,
      source: 'baidu',
    }));
  } catch {
    return [];
  }
};

const transformToutiaoData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { title?: string; source?: string; time?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `toutiao-${index}`,
      title: item.title || '',
      source: item.source || '头条',
      time: item.time,
      rank: index + 1,
    }));
  } catch {
    return [];
  }
};

const transformBingData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { title?: string; url?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `bing-${index}`,
      title: item.title || '',
      url: item.url,
      rank: index + 1,
      source: 'bing',
    }));
  } catch {
    return [];
  }
};

const transformRednoteData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { title?: string; likes?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `rednote-${index}`,
      title: item.title || '',
      hot: item.likes,
      rank: index + 1,
      source: 'rednote',
    }));
  } catch {
    return [];
  }
};

const transformHackerNewsData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { id?: number; title?: string; score?: number; url?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `hn-${item.id || index}`,
      title: item.title || '',
      hot: item.score,
      url: item.url,
      rank: index + 1,
      source: 'hacker-news',
    }));
  } catch {
    return [];
  }
};

const transformAINewsData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { data?: { title?: string; source?: string; time?: string }[] };
    return (dataObj?.data || []).map((item, index) => ({
      id: `ai-${index}`,
      title: item.title || '',
      source: item.source || 'AI News',
      time: item.time,
      rank: index + 1,
    }));
  } catch {
    return [];
  }
};

const transform60sData = (data: unknown): NewsItem[] => {
  try {
    const dataObj = data as { news?: string[] };
    return (dataObj?.news || []).map((item, index) => ({
      id: `60s-${index}`,
      title: item,
      rank: index + 1,
      source: '60s',
    }));
  } catch {
    return [];
  }
};

const transformData = (data: unknown, platformId: string): NewsItem[] => {
  switch (platformId) {
    case 'weibo':
      return transformWeiboData(data);
    case 'zhihu':
      return transformZhihuData(data);
    case 'douyin':
      return transformDouyinData(data);
    case 'baidu':
      return transformBaiduData(data);
    case 'toutiao':
      return transformToutiaoData(data);
    case 'bing':
      return transformBingData(data);
    case 'rednote':
      return transformRednoteData(data);
    case 'hacker-news':
      return transformHackerNewsData(data);
    case 'ai-news':
      return transformAINewsData(data);
    case '60s':
      return transform60sData(data);
    default:
      return [];
  }
};

export const useNews = (platformIds?: string[]): UseNewsResult => {
  const [news, setNews] = useState<Map<string, NewsItem[]>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPlatform = useCallback(async (platform: Platform): Promise<{ platform: Platform; items: NewsItem[] }> => {
    try {
      const response = await fetch(`${API_BASE}${platform.apiPath}`, {
        mode: 'cors',
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const items = transformData(data, platform.id);
      
      // If API returns empty, use mock data
      if (items.length === 0 && mockData[platform.id]) {
        return { platform, items: mockData[platform.id] };
      }
      
      return { platform, items };
    } catch (err) {
      // Use mock data when API fails
      if (mockData[platform.id]) {
        return { platform, items: mockData[platform.id] };
      }
      console.error(`Failed to fetch ${platform.name}:`, err);
      return { platform, items: [] };
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    const targetPlatforms = platformIds
      ? platforms.filter(p => platformIds.includes(p.id))
      : platforms;

    try {
      const results = await Promise.all(targetPlatforms.map(fetchPlatform));
      const newNews = new Map<string, NewsItem[]>();
      
      results.forEach(({ platform, items }) => {
        if (items.length > 0) {
          newNews.set(platform.id, items);
        }
      });
      
      setNews(newNews);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
      // Use mock data as fallback
      const mockNews = new Map<string, NewsItem[]>();
      Object.entries(mockData).forEach(([key, items]) => {
        mockNews.set(key, items);
      });
      setNews(mockNews);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  }, [platformIds, fetchPlatform]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, [refresh]);

  return { news, loading, error, refresh, lastUpdated };
};

export const usePlatformNews = (platformId: string) => {
  const platform = platforms.find(p => p.id === platformId);
  const { news, loading, error, refresh, lastUpdated } = useNews(platformId ? [platformId] : undefined);
  
  return {
    platform,
    items: platformId ? news.get(platformId) || [] : [],
    loading,
    error,
    refresh,
    lastUpdated,
  };
};
