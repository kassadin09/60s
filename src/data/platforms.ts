import { Platform } from '../types';

export const platforms: Platform[] = [
  { id: '60s', name: '60秒资讯', icon: 'Clock', color: '#00d4aa', apiPath: '/v2/60s' },
  { id: 'weibo', name: '微博热搜', icon: 'Flame', color: '#ff8200', apiPath: '/v2/weibo' },
  { id: 'zhihu', name: '知乎热榜', icon: 'Brain', color: '#0084ff', apiPath: '/v2/zhihu' },
  { id: 'douyin', name: '抖音热点', icon: 'Video', color: '#fe2c55', apiPath: '/v2/douyin' },
  { id: 'baidu', name: '百度热搜', icon: 'Search', color: '#2932e1', apiPath: '/v2/baidu/hot' },
  { id: 'toutiao', name: '头条新闻', icon: 'Newspaper', color: '#ff0000', apiPath: '/v2/toutiao' },
  { id: 'bing', name: '必应搜索', icon: 'Globe', color: '#00809d', apiPath: '/v2/bing' },
  { id: 'rednote', name: '小红书', icon: 'Bookmark', color: '#ff2442', apiPath: '/v2/rednote' },
  { id: 'hacker-news', name: 'Hacker News', icon: 'Code', color: '#ff6600', apiPath: '/v2/hacker-news/top' },
  { id: 'ai-news', name: 'AI News', icon: 'Sparkles', color: '#9333ea', apiPath: '/v2/ai-news' },
];

export const getPlatformById = (id: string): Platform | undefined => {
  return platforms.find(p => p.id === id);
};
