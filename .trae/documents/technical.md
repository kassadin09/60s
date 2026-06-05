# 60s API 文档网站 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph Client["前端 (React)"]
        UI[用户界面]
        State[状态管理]
        Router[路由管理]
    end
    
    subgraph Data["数据层"]
        API[API配置数据]
        Docs[文档内容]
    end
    
    UI --> State
    State --> Router
    Router --> API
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
| `/` | HomePage | 首页，展示分类导航和热门API |
| `/docs/:category/:apiId` | DocPage | API详情页 |

## 4. 页面结构

### 4.1 首页组件结构

```
src/pages/HomePage.tsx
├── Header (搜索框 + Logo)
├── Sidebar (分类导航)
└── Content
    ├── HeroSection (欢迎语)
    ├── CategoryGrid (分类卡片)
    └── PopularApis (热门API列表)
```

### 4.2 详情页组件结构

```
src/pages/DocPage.tsx
├── Sidebar (API列表导航)
└── Content
    ├── ApiHeader (API名称 + 描述)
    ├── EndpointInfo (请求方法 + URL)
    ├── ParamsTable (参数说明)
    ├── ResponseExample (响应示例)
    └── TryItPanel (在线试用)
```

## 5. 数据结构

### 5.1 API配置类型

```typescript
interface ApiEndpoint {
  id: string;
  name: string;
  category: string;
  description: string;
  method: 'GET' | 'POST';
  path: string;
  params?: ApiParam[];
  responseExample?: object;
}

interface ApiParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default?: string;
}
```

## 6. 目录结构

```
src/
├── components/
│   ├── Layout/
│   ├── Sidebar/
│   ├── ApiCard/
│   ├── ParamsTable/
│   ├── ResponseExample/
│   └── TryItPanel/
├── pages/
│   ├── HomePage.tsx
│   └── DocPage.tsx
├── data/
│   └── apis.ts       # API配置数据
├── store/
│   └── useStore.ts   # Zustand状态
├── types/
│   └── index.ts      # 类型定义
├── App.tsx
└── main.tsx
```
