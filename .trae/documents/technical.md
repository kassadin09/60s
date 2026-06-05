# 60s 新闻资讯聚合平台 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph Client["前端 (React)"]
        UI[用户界面]
        Store[状态管理]
        API[API调用]
    end
    
    subgraph Backend["后端API"]
        60s[60s API]
        weibo[微博]
        zhihu[知乎]
        douyin[抖音]
        baidu[百度]
    end
    
    UI --> Store
    Store --> API
    API --> 60s
    API --> weibo
    API --> zhihu
    API --> douyin
    API --> baidu
```

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS
- **状态管理**：Zustand
- **路由**：React Router DOM
- **图标库**：Lucide React

## 3. 路由定义

| 路由 | 页面 | 描述 |
|------|------|------|
| `/` | HomePage | 首页，聚合所有平台热门资讯 |
| `/platform/:platform` | PlatformPage | 单一平台热门资讯 |

## 4. 数据结构

### 4.1 资讯项

```typescript
interface NewsItem {
  id: string;
  title: string;
  hot?: string | number;
  url: string;
  source: string;
  rank?: number;
  time?: string;
  extra?: Record<string, any>;
}
```

### 4.2 平台配置

```typescript
interface Platform {
  id: string;
  name: string;
  icon: string;
  color: string;
  apiPath: string;
}
```

## 5. 目录结构

```
src/
├── components/
│   ├── Sidebar.tsx       # 侧边栏导航
│   ├── NewsCard.tsx      # 资讯卡片
│   ├── PlatformBadge.tsx  # 平台标签
│   └── NewsList.tsx      # 资讯列表
├── pages/
│   ├── HomePage.tsx      # 首页
│   └── PlatformPage.tsx  # 平台页
├── hooks/
│   └── useNews.ts        # 获取新闻数据
├── data/
│   └── platforms.ts      # 平台配置
├── store/
│   └── useStore.ts       # 状态管理
├── types/
│   └── index.ts          # 类型定义
├── App.tsx
└── main.tsx
```
