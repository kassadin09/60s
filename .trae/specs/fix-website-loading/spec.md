# 60s 新闻资讯聚合平台 - 继续开发

## Why
用户反馈网站无法运行打开，看不到数据。需要确保网站能够正常运行，数据能够即时显示，加载速度快。

## What Changes
- 修复网站无法运行的问题
- 确保数据即时显示，不等待API超时
- 优化页面加载速度
- 确保mock数据正确渲染

## Impact
- 受影响的代码：src/hooks/useNews.ts, src/pages/HomePage.tsx, src/App.tsx

## ADDED Requirements

### Requirement: 网站正常运行
网站必须能够正常启动并显示数据

#### Scenario: 页面加载成功
- **WHEN** 用户访问网站
- **THEN** 页面应在1秒内加载完成并显示mock数据

### Requirement: 数据即时显示
页面加载时应立即显示mock数据，不等待API请求

#### Scenario: 即时显示
- **WHEN** 页面开始加载
- **THEN** 应立即显示mock数据，无需等待网络请求

### Requirement: 真实数据更新
后台尝试获取真实数据，成功后更新显示

#### Scenario: 数据更新
- **WHEN** 真实API数据获取成功
- **THEN** 应替换mock数据为真实数据

## MODIFIED Requirements

### Requirement: 加载策略
修改数据加载策略，采用同步mock + 异步真实数据的混合模式
