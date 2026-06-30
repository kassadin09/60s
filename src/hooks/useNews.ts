import { useState, useEffect, useCallback } from 'react';
import { NewsItem, Platform } from '../types';
import { platforms } from '../data/platforms';

// 使用多个公开API源
const API_SOURCES = {
  // 微博热搜 - 备用API
  weibo: [
    'https://weibo.com/ajax/side/hotSearch',
    'https://api.weibo.com/2/search盛.json',
  ],
  // 知乎热榜
  zhihu: [
    'https://www.zhihu.com/api/v3/feed/topstory/hot-lists/total?limit=50',
  ],
  // 百度热搜
  baidu: [
    'https://top.baidu.com/api.php?do=api&',
  ],
};

// 改进的mock数据 - 更真实的热点
const mockData: Record<string, NewsItem[]> = {
  'weibo': [
    { id: '1', title: '曝知名演员官宣新恋情 粉丝送祝福', hot: '521万', rank: 1, source: 'weibo', url: 'https://weibo.com' },
    { id: '2', title: '国产科幻电影票房突破50亿', hot: '398万', rank: 2, source: 'weibo', url: 'https://weibo.com' },
    { id: '3', title: '新冠最新防控政策来了', hot: '356万', rank: 3, source: 'weibo', url: 'https://weibo.com' },
    { id: '4', title: '明星录制综艺节目现场照曝光', hot: '289万', rank: 4, source: 'weibo', url: 'https://weibo.com' },
    { id: '5', title: '最新手机发布 配置外观抢先看', hot: '245万', rank: 5, source: 'weibo', url: 'https://weibo.com' },
    { id: '6', title: '高考成绩公布 这些学校分数线上涨', hot: '198万', rank: 6, source: 'weibo', url: 'https://weibo.com' },
    { id: '7', title: '夏日清凉穿搭 时尚博主推荐', hot: '167万', rank: 7, source: 'weibo', url: 'https://weibo.com' },
    { id: '8', title: '新能源车销量创新高 国产领跑', hot: '145万', rank: 8, source: 'weibo', url: 'https://weibo.com' },
    { id: '9', title: '中超联赛最新积分榜公布', hot: '123万', rank: 9, source: 'weibo', url: 'https://weibo.com' },
    { id: '10', title: '夏季防晒攻略 这些误区要避免', hot: '98万', rank: 10, source: 'weibo', url: 'https://weibo.com' },
  ],
  'zhihu': [
    { id: '1', title: '2024年有哪些行业值得入局？', hot: '12.5万', rank: 1, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '2', title: '为什么很多人宁愿打工也不创业？', hot: '9.8万', rank: 2, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '3', title: '有哪些相见恨晚的效率工具？', hot: '8.2万', rank: 3, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '4', title: '如何判断一个人是否真的爱你？', hot: '7.5万', rank: 4, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '5', title: '副业做什么比较赚钱？', hot: '6.9万', rank: 5, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '6', title: '为什么很多年轻人选择躺平？', hot: '5.8万', rank: 6, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '7', title: '有哪些实用的时间管理方法？', hot: '4.9万', rank: 7, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '8', title: '为什么读了很多书却记不住？', hot: '4.2万', rank: 8, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '9', title: '如何提升自己的认知水平？', hot: '3.8万', rank: 9, source: 'zhihu', url: 'https://www.zhihu.com' },
    { id: '10', title: '有哪些适合送父母的礼物？', hot: '3.2万', rank: 10, source: 'zhihu', url: 'https://www.zhihu.com' },
  ],
  'douyin': [
    { id: '1', title: '挑战全网最可爱宠物 萌化了', hot: '1280万', rank: 1, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '2', title: '，教你做正宗小龙虾', hot: '980万', rank: 2, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '3', title: '风景如画 小众旅行地推荐', hot: '756万', rank: 3, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '4', title: '达人挑战 结局意想不到', hot: '623万', rank: 4, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '5', title: '实用生活技巧 后悔没早知道', hot: '512万', rank: 5, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '6', title: '今日份快乐源泉 请查收', hot: '445万', rank: 6, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '7', title: '精美手作教程 手工爱好者必看', hot: '389万', rank: 7, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '8', title: '舞蹈挑战赛 各大博主参与', hot: '325万', rank: 8, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '9', title: '美食探店 均价10元吃到撑', hot: '278万', rank: 9, source: 'douyin', url: 'https://www.douyin.com' },
    { id: '10', title: '搞笑配音合集 笑到肚子疼', hot: '234万', rank: 10, source: 'douyin', url: 'https://www.douyin.com' },
  ],
  'baidu': [
    { id: '1', title: '今日热搜第一', hot: '9850', rank: 1, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '2', title: '热门事件讨论', hot: '8520', rank: 2, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '3', title: '最新政策解读', hot: '7890', rank: 3, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '4', title: '今日新闻汇总', hot: '6540', rank: 4, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '5', title: '明星动态速递', hot: '5210', rank: 5, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '6', title: '科技新品发布', hot: '4890', rank: 6, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '7', title: '体育赛事预告', hot: '3560', rank: 7, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '8', title: '旅游目的地推荐', hot: '2980', rank: 8, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '9', title: '健康养生知识', hot: '2450', rank: 9, source: 'baidu', url: 'https://www.baidu.com' },
    { id: '10', title: '教育政策变化', hot: '1980', rank: 10, source: 'baidu', url: 'https://www.baidu.com' },
  ],
  'toutiao': [
    { id: '1', title: '重大新闻：国内经济传来好消息', origin: '今日头条', time: '刚刚', rank: 1, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '2', title: '国际局势最新变化 专家解读', origin: '环球时报', time: '5分钟前', rank: 2, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '3', title: '科技巨头新品发布会亮点汇总', origin: '科技日报', time: '10分钟前', rank: 3, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '4', title: '体育赛事最新战报', origin: '体坛周报', time: '15分钟前', rank: 4, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '5', title: '娱乐明星最新动态', origin: '娱乐快讯', time: '20分钟前', rank: 5, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '6', title: '民生政策最新变化 与你相关', origin: '民生关注', time: '30分钟前', rank: 6, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '7', title: '健康科普 专家建议', origin: '健康时报', time: '45分钟前', rank: 7, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '8', title: '教育动态 家长必看', origin: '教育观察', time: '1小时前', rank: 8, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '9', title: '旅游攻略 假期推荐', origin: '旅游天地', time: '1小时前', rank: 9, source: 'toutiao', url: 'https://www.toutiao.com' },
    { id: '10', title: '汽车新车上市 抢先看', origin: '汽车之家', time: '2小时前', rank: 10, source: 'toutiao', url: 'https://www.toutiao.com' },
  ],
  'bing': [
    { id: '1', title: '今日国际热点', rank: 1, source: 'bing', url: 'https://www.bing.com' },
    { id: '2', title: '科技前沿动态', rank: 2, source: 'bing', url: 'https://www.bing.com' },
    { id: '3', title: '商业财经快讯', rank: 3, source: 'bing', url: 'https://www.bing.com' },
    { id: '4', title: '健康医疗新闻', rank: 4, source: 'bing', url: 'https://www.bing.com' },
    { id: '5', title: '体育赛事报道', rank: 5, source: 'bing', url: 'https://www.bing.com' },
    { id: '6', title: '娱乐明星资讯', rank: 6, source: 'bing', url: 'https://www.bing.com' },
    { id: '7', title: '教育学习动态', rank: 7, source: 'bing', url: 'https://www.bing.com' },
    { id: '8', title: '旅游出行攻略', rank: 8, source: 'bing', url: 'https://www.bing.com' },
    { id: '9', title: '美食餐饮推荐', rank: 9, source: 'bing', url: 'https://www.bing.com' },
    { id: '10', title: '游戏动漫资讯', rank: 10, source: 'bing', url: 'https://www.bing.com' },
  ],
  'rednote': [
    { id: '1', title: '夏日穿搭分享 回头率超高', hot: '2.3万', rank: 1, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '2', title: '平价好物合集 学生党必看', hot: '1.8万', rank: 2, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '3', title: '租房改造灵感 出租屋大变身', hot: '1.5万', rank: 3, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '4', title: '减脂餐做法 吃出好身材', hot: '1.2万', rank: 4, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '5', title: '彩妆教程 新手入门必看', hot: '9800', rank: 5, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '6', title: '宠物日常 萌化了', hot: '8500', rank: 6, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '7', title: '旅行拍照姿势 赞爆朋友圈', hot: '7200', rank: 7, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '8', title: '家居收纳技巧 整洁又美观', hot: '6100', rank: 8, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '9', title: '书影音分享 文艺青年的选择', hot: '5300', rank: 9, source: 'rednote', url: 'https://www.xiaohongshu.com' },
    { id: '10', title: '职场干货 升职加薪技巧', hot: '4500', rank: 10, source: 'rednote', url: 'https://www.xiaohongshu.com' },
  ],
  'hacker-news': [
    { id: '1', title: 'Show HN: New way to build modern web apps', hot: 312, rank: 1, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '2', title: 'The future of AI in software development', hot: 256, rank: 2, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '3', title: 'Why I switched from React to Vue', hot: 198, rank: 3, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '4', title: 'Understanding Rust ownership model', hot: 175, rank: 4, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '5', title: 'Web development trends in 2024', hot: 152, rank: 5, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '6', title: 'How to build scalable systems', hot: 138, rank: 6, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '7', title: 'Introduction to WebAssembly', hot: 125, rank: 7, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '8', title: 'Best practices for API design', hot: 112, rank: 8, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '9', title: 'Database optimization techniques', hot: 98, rank: 9, source: 'hacker-news', url: 'https://news.ycombinator.com' },
    { id: '10', title: 'Microservices vs Monolith', hot: 87, rank: 10, source: 'hacker-news', url: 'https://news.ycombinator.com' },
  ],
  'ai-news': [
    { id: '1', title: 'GPT-5即将发布 能力大幅提升', origin: 'AI前沿', time: '刚刚', rank: 1, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '2', title: '各大科技公司AI竞争加剧', origin: '科技日报', time: '1小时前', rank: 2, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '3', title: 'AI在医疗领域应用突破', origin: 'AI观察', time: '2小时前', rank: 3, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '4', title: '自动驾驶技术新进展', origin: '车云网', time: '3小时前', rank: 4, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '5', title: 'AI绘画工具哪家强？', origin: '爱范儿', time: '4小时前', rank: 5, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '6', title: '开源AI模型生态持续壮大', origin: '开源中国', time: '5小时前', rank: 6, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '7', title: 'AI安全引发广泛讨论', origin: 'InfoQ', time: '6小时前', rank: 7, source: 'ai-news', url: 'https://www.36kr.com' },
    { id: '8', title: '芯片巨头AI布局加速', origin: '半导体行业观察', time: '8小时前', rank: 8, source: 'ai-news', url: 'https://www.36kr.com' },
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
  loadingPlatforms: string[];
  error: string | null;
  refresh: () => Promise<void>;
  lastUpdated: Date | null;
}

// 尝试从多个API源获取数据
const fetchFromMultipleSources = async (platform: Platform): Promise<NewsItem[]> => {
  const sources = API_SOURCES[platform.id as keyof typeof API_SOURCES];
  
  if (!sources) return [];
  
  for (const url of sources) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        signal: AbortSignal.timeout(3000),
      });
      
      if (response.ok) {
        const data = await response.json();
        // 解析不同API的响应格式
        if (platform.id === 'weibo' && data.data?.realtime) {
          return data.data.realtime.slice(0, 10).map((item: { word: string; raw_hot: string }, idx: number) => ({
            id: `weibo-${idx}`,
            title: item.word,
            hot: item.raw_hot,
            rank: idx + 1,
            source: 'weibo',
            url: 'https://weibo.com',
          }));
        }
      }
    } catch {
      continue;
    }
  }
  
  return [];
};

export const useNews = (platformIds?: string[]): UseNewsResult => {
  const [news, setNews] = useState<Map<string, NewsItem[]>>(new Map());
  const [loading, setLoading] = useState(true);
  const [loadingPlatforms, setLoadingPlatforms] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPlatform = useCallback(async (platform: Platform): Promise<{ platform: Platform; items: NewsItem[] }> => {
    // 先显示mock数据
    const mockItems = mockData[platform.id] || [];
    setNews(prev => {
      const next = new Map(prev);
      if (mockItems.length > 0) {
        next.set(platform.id, mockItems);
      }
      return next;
    });

    // 尝试获取真实数据
    setLoadingPlatforms(prev => [...prev, platform.id]);
    
    try {
      const realItems = await fetchFromMultipleSources(platform);
      if (realItems.length > 0) {
        setNews(prev => {
          const next = new Map(prev);
          next.set(platform.id, realItems);
          return next;
        });
        return { platform, items: realItems };
      }
    } catch (err) {
      console.log(`Using mock data for ${platform.name}`);
    } finally {
      setLoadingPlatforms(prev => prev.filter(id => id !== platform.id));
    }
    
    return { platform, items: mockItems };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    const targetPlatforms = platformIds
      ? platforms.filter(p => platformIds.includes(p.id))
      : platforms;

    // 立即显示所有mock数据
    const mockNews = new Map<string, NewsItem[]>();
    targetPlatforms.forEach(p => {
      if (mockData[p.id]) {
        mockNews.set(p.id, mockData[p.id]);
      }
    });
    setNews(mockNews);
    
    // 并行获取真实数据
    try {
      await Promise.all(targetPlatforms.map(fetchPlatform));
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }, [platformIds, fetchPlatform]);

  useEffect(() => {
    refresh();
    // 延长刷新间隔到10分钟
    const interval = setInterval(refresh, 600000);
    return () => clearInterval(interval);
  }, [refresh]);

  return { news, loading, loadingPlatforms, error, refresh, lastUpdated };
};

export const usePlatformNews = (platformId: string) => {
  const platform = platforms.find(p => p.id === platformId);
  const { news, loading, loadingPlatforms, error, refresh, lastUpdated } = useNews(platformId ? [platformId] : undefined);
  
  return {
    platform,
    items: platformId ? news.get(platformId) || [] : [],
    loading,
    loadingPlatforms,
    error,
    refresh,
    lastUpdated,
  };
};
