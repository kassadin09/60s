import { ApiEndpoint, Category } from '../types';

export const categories: Category[] = [
  { id: 'news', name: '资讯热点', icon: 'TrendingUp', description: '热点资讯、热门榜单' },
  { id: 'tools', name: '实用工具', icon: 'Wrench', description: '天气、翻译、查询等工具' },
  { id: 'life', name: '生活服务', icon: 'Coffee', description: '生活便利服务' },
  { id: 'entertainment', name: '娱乐休闲', icon: 'Gamepad2', description: '娱乐段子、休闲娱乐' },
  { id: 'data', name: '数据查询', icon: 'Database', description: '百科、电影等数据查询' },
];

export const apiEndpoints: ApiEndpoint[] = [
  // 资讯热点
  {
    id: '60s',
    name: '60秒资讯',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取每天60秒内的热门资讯摘要，包含国内外重要新闻',
    method: 'GET',
    path: '/v2/60s',
    responseExample: {
      "date": "2024-01-15",
      "news": [
        "科技：AI领域迎来重大突破",
        "经济：新能源汽车销量创新高",
        "国际：联合国召开气候会议"
      ]
    }
  },
  {
    id: 'zhihu',
    name: '知乎热榜',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取知乎今日热榜数据，包含热门问题和高赞回答',
    method: 'GET',
    path: '/v2/zhihu',
    responseExample: {
      "success": true,
      "data": [
        { "title": "有哪些相见恨晚的效率工具？", "hot": "125000" },
        { "title": "2024年值得关注的行业有哪些？", "hot": "98000" }
      ]
    }
  },
  {
    id: 'weibo',
    name: '微博热搜',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取微博实时热搜榜数据，了解当前热门话题',
    method: 'GET',
    path: '/v2/weibo',
    responseExample: {
      "success": true,
      "data": [
        { "rank": 1, "word": "明星官宣新恋情", "num": "500万+" }
      ]
    }
  },
  {
    id: 'toutiao',
    name: '头条新闻',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取今日头条热门新闻资讯',
    method: 'GET',
    path: '/v2/toutiao',
    responseExample: {
      "success": true,
      "data": [
        { "title": "重大新闻标题", "source": "某某新闻", "time": "2小时前" }
      ]
    }
  },
  {
    id: 'douyin',
    name: '抖音热点',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取抖音热门视频榜单和热点话题',
    method: 'GET',
    path: '/v2/douyin',
    responseExample: {
      "success": true,
      "data": [
        { "word": "热门话题", "hot": "1000万+" }
      ]
    }
  },
  {
    id: 'baidu',
    name: '百度热点',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取百度搜索热点排行榜',
    method: 'GET',
    path: '/v2/baidu/hot',
    responseExample: {
      "success": true,
      "data": [
        { "rank": 1, "keyword": "搜索热点", "index": "9500" }
      ]
    }
  },
  {
    id: 'bing',
    name: '必应搜索',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取必应每日搜索热门榜单',
    method: 'GET',
    path: '/v2/bing',
    responseExample: {
      "success": true,
      "data": [
        { "title": "热门搜索", "url": "https://..." }
      ]
    }
  },
  {
    id: 'rednote',
    name: '小红书',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取小红书热门笔记和话题',
    method: 'GET',
    path: '/v2/rednote',
    responseExample: {
      "success": true,
      "data": [
        { "title": "热门笔记标题", "likes": "1万+" }
      ]
    }
  },
  {
    id: 'ai-news',
    name: 'AI新闻',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取最新的人工智能行业新闻资讯',
    method: 'GET',
    path: '/v2/ai-news',
    responseExample: {
      "success": true,
      "data": [
        { "title": "AI模型新突破", "source": "AI News", "time": "1小时前" }
      ]
    }
  },
  {
    id: 'hacker-news',
    name: 'Hacker News',
    category: 'news',
    categoryName: '资讯热点',
    description: '获取Hacker News热门技术文章',
    method: 'GET',
    path: '/v2/hacker-news/top',
    params: [
      { name: 'type', type: 'string', required: false, description: '类型：top, best, new', default: 'top' }
    ],
    responseExample: {
      "success": true,
      "data": [
        { "id": 123, "title": "技术文章标题", "score": 100, "url": "https://..." }
      ]
    }
  },
  // 实用工具
  {
    id: 'weather',
    name: '天气查询',
    category: 'tools',
    categoryName: '实用工具',
    description: '获取指定城市的实时天气和预报信息',
    method: 'GET',
    path: '/v2/weather/realtime',
    params: [
      { name: 'city', type: 'string', required: true, description: '城市名称，如：北京、上海' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "city": "北京",
        "weather": "晴",
        "temp": "25",
        "humidity": "45%"
      }
    }
  },
  {
    id: 'fanyi',
    name: '翻译',
    category: 'tools',
    categoryName: '实用工具',
    description: '支持多语言的文本翻译服务',
    method: 'POST',
    path: '/v2/fanyi',
    params: [
      { name: 'text', type: 'string', required: true, description: '要翻译的文本' },
      { name: 'from', type: 'string', required: false, description: '源语言', default: 'auto' },
      { name: 'to', type: 'string', required: false, description: '目标语言', default: 'zh' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "text": "Hello",
        "result": "你好"
      }
    }
  },
  {
    id: 'ip',
    name: 'IP查询',
    category: 'tools',
    categoryName: '实用工具',
    description: '查询IP地址的地理位置信息',
    method: 'GET',
    path: '/v2/ip',
    params: [
      { name: 'ip', type: 'string', required: false, description: '要查询的IP地址，默认获取本机IP' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "ip": "123.123.123.123",
        "country": "中国",
        "region": "北京",
        "city": "北京市",
        "isp": "运营商"
      }
    }
  },
  {
    id: 'qrcode',
    name: '二维码生成',
    category: 'tools',
    categoryName: '实用工具',
    description: '将文本或URL转换为二维码图片',
    method: 'GET',
    path: '/v2/qrcode',
    params: [
      { name: 'text', type: 'string', required: true, description: '要生成二维码的内容' },
      { name: 'size', type: 'number', required: false, description: '二维码尺寸', default: '200' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "url": "https://api.example.com/qr/xxx.png"
      }
    }
  },
  {
    id: 'password',
    name: '密码强度检测',
    category: 'tools',
    categoryName: '实用工具',
    description: '检测密码强度并提供安全建议',
    method: 'GET',
    path: '/v2/password',
    params: [
      { name: 'password', type: 'string', required: true, description: '要检测的密码' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "score": 85,
        "level": "强",
        "suggestions": ["建议添加特殊字符"]
      }
    }
  },
  {
    id: 'color',
    name: '随机颜色',
    category: 'tools',
    categoryName: '实用工具',
    description: '生成随机颜色值和调色板',
    method: 'GET',
    path: '/v2/color/random',
    responseExample: {
      "success": true,
      "data": {
        "hex": "#FF5733",
        "rgb": "rgb(255, 87, 51)",
        "hsl": "hsl(10, 100%, 60%)"
      }
    }
  },
  {
    id: 'hash',
    name: 'URL哈希',
    category: 'tools',
    categoryName: '实用工具',
    description: '对URL进行MD5或SHA加密处理',
    method: 'POST',
    path: '/v2/hash',
    params: [
      { name: 'url', type: 'string', required: true, description: '要哈希的URL' },
      { name: 'type', type: 'string', required: false, description: '哈希类型：md5, sha1, sha256', default: 'md5' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "original": "https://example.com",
        "hash": "abc123..."
      }
    }
  },
  {
    id: 'lyric',
    name: '歌词搜索',
    category: 'tools',
    categoryName: '实用工具',
    description: '根据歌曲名或歌词搜索歌曲',
    method: 'GET',
    path: '/v2/lyric',
    params: [
      { name: 'keyword', type: 'string', required: true, description: '搜索关键词' }
    ],
    responseExample: {
      "success": true,
      "data": [
        { "title": "歌曲名", "artist": "歌手", "lyric": "歌词内容..." }
      ]
    }
  },
  // 生活服务
  {
    id: 'lunar',
    name: '农历查询',
    category: 'life',
    categoryName: '生活服务',
    description: '查询公历与农历日期转换、节气、吉日等信息',
    method: 'GET',
    path: '/v2/lunar',
    params: [
      { name: 'date', type: 'string', required: false, description: '日期，格式：YYYY-MM-DD，默认今天' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "date": "2024-01-15",
        "lunar": "腊月初五",
        "solarTerm": "小寒",
        "festival": null
      }
    }
  },
  {
    id: 'health',
    name: '健康提示',
    category: 'life',
    categoryName: '生活服务',
    description: '获取每日健康养生小贴士',
    method: 'GET',
    path: '/v2/health',
    responseExample: {
      "success": true,
      "data": {
        "tip": "今日养生建议：早睡早起对身体有益",
        "suitable": "适合进行轻度运动"
      }
    }
  },
  {
    id: 'kfc',
    name: '肯德基优惠',
    category: 'life',
    categoryName: '生活服务',
    description: '获取肯德基最新优惠活动信息',
    method: 'GET',
    path: '/v2/kfc',
    responseExample: {
      "success": true,
      "data": [
        { "title": "优惠活动", "discount": "5折起", "time": "即日起至月底" }
      ]
    }
  },
  {
    id: 'epic',
    name: 'Epic免费游戏',
    category: 'life',
    categoryName: '生活服务',
    description: '获取Epic本周免费游戏列表',
    method: 'GET',
    path: '/v2/epic',
    responseExample: {
      "success": true,
      "data": [
        { "title": "免费游戏名", "originalPrice": "$59.99", "freePrice": "免费" }
      ]
    }
  },
  {
    id: 'exchange-rate',
    name: '汇率换算',
    category: 'life',
    categoryName: '生活服务',
    description: '获取实时外汇汇率信息',
    method: 'GET',
    path: '/v2/exchange-rate',
    params: [
      { name: 'from', type: 'string', required: false, description: '源货币', default: 'USD' },
      { name: 'to', type: 'string', required: false, description: '目标货币', default: 'CNY' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "from": "USD",
        "to": "CNY",
        "rate": 7.24,
        "updateTime": "2024-01-15 10:00:00"
      }
    }
  },
  // 娱乐休闲
  {
    id: 'duanzi',
    name: '段子',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取最新最热的搞笑段子',
    method: 'GET',
    path: '/v2/duanzi',
    responseExample: {
      "success": true,
      "data": [
        { "content": "段子内容", "author": "网友" }
      ]
    }
  },
  {
    id: 'fabing',
    name: '糗事百科',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取糗事百科上的搞笑糗事',
    method: 'GET',
    path: '/v2/fabing',
    responseExample: {
      "success": true,
      "data": [
        { "content": "糗事内容", "votes": 520 }
      ]
    }
  },
  {
    id: 'changya',
    name: '脑筋急转弯',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取脑筋急转弯题目和答案',
    method: 'GET',
    path: '/v2/changya',
    responseExample: {
      "success": true,
      "data": [
        { "question": "问题", "answer": "答案" }
      ]
    }
  },
  {
    id: 'hitokoto',
    name: '一言',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取一言提供的经典语句',
    method: 'GET',
    path: '/v2/hitokoto',
    responseExample: {
      "success": true,
      "data": {
        "text": "句子内容",
        "from": "出处"
      }
    }
  },
  {
    id: 'bili',
    name: 'B站封面',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取B站视频封面图片',
    method: 'GET',
    path: '/v2/bili',
    params: [
      { name: 'bvid', type: 'string', required: true, description: 'B站视频BV号' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "cover": "https://..."
      }
    }
  },
  {
    id: 'ncm',
    name: '网易云音乐',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取网易云音乐榜单和歌曲信息',
    method: 'GET',
    path: '/v2/ncm-rank/list',
    responseExample: {
      "success": true,
      "data": [
        { "id": 1, "name": "热歌榜", "updateTime": "2024-01-15" }
      ]
    }
  },
  {
    id: 'dad-joke',
    name: 'Dad Joke',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取英文冷笑话',
    method: 'GET',
    path: '/v2/dad-joke',
    responseExample: {
      "success": true,
      "data": {
        "joke": "Why do programmers prefer dark mode? Because light attracts bugs."
      }
    }
  },
  // 数据查询
  {
    id: 'baike',
    name: '百科查询',
    category: 'data',
    categoryName: '数据查询',
    description: '查询词条的百科信息',
    method: 'GET',
    path: '/v2/baike',
    params: [
      { name: 'word', type: 'string', required: true, description: '要查询的词条' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "word": "词条名",
        "description": "词条简介",
        "content": "详细内容"
      }
    }
  },
  {
    id: 'dongchedi',
    name: '懂车帝',
    category: 'data',
    categoryName: '数据查询',
    description: '获取汽车车型配置和价格信息',
    method: 'GET',
    path: '/v2/dongchedi',
    params: [
      { name: 'keyword', type: 'string', required: false, description: '搜索关键词' }
    ],
    responseExample: {
      "success": true,
      "data": [
        { "name": "车型", "price": "10-20万" }
      ]
    }
  },
  {
    id: 'maoyan',
    name: '猫眼电影',
    category: 'data',
    categoryName: '数据查询',
    description: '获取电影票房和排片信息',
    method: 'GET',
    path: '/v2/maoyan/all/movie',
    responseExample: {
      "success": true,
      "data": [
        { "name": "电影名", "boxOffice": "10亿", "releaseDate": "2024-01-01" }
      ]
    }
  },
  {
    id: 'qq',
    name: 'QQ资料',
    category: 'data',
    categoryName: '数据查询',
    description: '获取QQ用户基本信息',
    method: 'GET',
    path: '/v2/beta/qq/profile',
    params: [
      { name: 'qq', type: 'string', required: true, description: 'QQ号' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "qq": "123456",
        "nickname": "昵称",
        "avatar": "https://..."
      }
    }
  },
  {
    id: 'today-in-history',
    name: '历史上的今天',
    category: 'data',
    categoryName: '数据查询',
    description: '获取历史上今天发生的重要事件',
    method: 'GET',
    path: '/v2/today-in-history',
    responseExample: {
      "success": true,
      "data": [
        { "year": "1949年", "title": "事件描述" }
      ]
    }
  },
  {
    id: 'awesome-js',
    name: 'Awesome JS',
    category: 'data',
    categoryName: '数据查询',
    description: '获取JavaScript优秀资源列表',
    method: 'GET',
    path: '/v2/awesome-js',
    responseExample: {
      "success": true,
      "data": [
        { "name": "项目名", "description": "项目描述", "url": "https://..." }
      ]
    }
  },
  {
    id: 'chemical',
    name: '化学元素',
    category: 'data',
    categoryName: '数据查询',
    description: '查询化学元素周期表信息',
    method: 'GET',
    path: '/v2/chemical',
    params: [
      { name: 'symbol', type: 'string', required: false, description: '元素符号，如：Fe, Cu' }
    ],
    responseExample: {
      "success": true,
      "data": [
        { "symbol": "Fe", "name": "铁", "atomicNumber": 26, "atomicMass": 55.85 }
      ]
    }
  },
  {
    id: 'answer',
    name: '问答',
    category: 'tools',
    categoryName: '实用工具',
    description: '智能问答服务',
    method: 'GET',
    path: '/v2/answer',
    params: [
      { name: 'question', type: 'string', required: true, description: '问题内容' }
    ],
    responseExample: {
      "success": true,
      "data": {
        "question": "问题",
        "answer": "回答"
      }
    }
  },
  {
    id: 'luck',
    name: '今日运势',
    category: 'entertainment',
    categoryName: '娱乐休闲',
    description: '获取今日幸运指数和运势建议',
    method: 'GET',
    path: '/v2/luck',
    responseExample: {
      "success": true,
      "data": {
        "date": "2024-01-15",
        "score": 85,
        "sign": "吉",
        "advice": "今日宜：出行、聚会"
      }
    }
  }
];

export const getApisByCategory = (categoryId: string) => {
  return apiEndpoints.filter(api => api.category === categoryId);
};

export const getApiById = (apiId: string) => {
  return apiEndpoints.find(api => api.id === apiId);
};

export const searchApis = (keyword: string) => {
  const lower = keyword.toLowerCase();
  return apiEndpoints.filter(api => 
    api.name.toLowerCase().includes(lower) || 
    api.description.toLowerCase().includes(lower)
  );
};
