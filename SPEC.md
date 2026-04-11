# 运维教程 APP - 规格文档

## 1. 项目概述

- **项目名称**: OpsGuide - 运维部署教程宝
- **类型**: WebApp (React + Next.js)
- **核心功能**: 提供各类运维工具的部署教程，分类浏览，一键复制命令
- **目标用户**: 运维工程师、DevOps工程师、后端开发

## 2. UI/UX 规格

### 布局结构

- **顶部导航**: 固定 header，包含 logo、搜索框、分类筛选
- **主内容区**: 分类卡片网格 + 教程列表
- **侧边栏**: 桌面端显示分类目录 (可选)
- **底部**: 无需底部导航，使用单页滚动

### 响应式断点
- Mobile: < 768px (单列卡片)
- Tablet: 768px - 1024px (2列卡片)
- Desktop: > 1024px (3-4列卡片)

### 视觉设计

**色彩方案 (暗色主题 - 运维风格)**
- 背景主色: `#0d1117` (GitHub Dark)
- 卡片背景: `#161b22`
- 边框色: `#30363d`
- 主强调色: `#58a6ff` (蓝色 - 科技感)
- 次强调色: `#238636` (绿色 - 成功/运行)
- 警告色: `#d29922` (黄色)
- 错误色: `#f85149` (红色)
- 文字主色: `#c9d1d9`
- 文字次色: `#8b949e`

**字体**
- 标题: `JetBrains Mono` (等宽，代码感)
- 正文: `Inter` / `system-ui`
- 代码: `JetBrains Mono`, `Fira Code`

**间距系统**
- 基础单位: 4px
- 卡片内边距: 24px
- 卡片间距: 16px
- 区块间距: 32px

**视觉效果**
- 卡片: 轻微发光边框 (hover时)
- 按钮: 悬停时微光效果
- 代码块: 语法高亮 + 复制按钮
- 过渡: 150ms ease-out

### 组件列表

1. **Header**: Logo + 搜索框 + 分类标签
2. **CategoryCard**: 分类图标 + 名称 + 教程数量
3. **TutorialCard**: 教程标题 + 描述 + 难度标签 + 预估时间
4. **TutorialDetail**: 步骤式教程页面
5. **CodeBlock**: 带语法高亮的代码块 + 一键复制
6. **SearchBar**: 搜索输入 + 自动补全
7. **Tag**: 难度/类型标签
8. **StepIndicator**: 步骤进度指示器

## 3. 功能规格

### 核心功能

1. **教程分类浏览**
   - 容器化: Docker, Kubernetes, Podman
   - 监控系统: Prometheus, Grafana, Zabbix, ELK
   - Web服务器: Nginx, Apache, Caddy
   - 数据库: MySQL, PostgreSQL, Redis, MongoDB
   - CI/CD: Jenkins, GitLab CI, GitHub Actions, ArgoCD
   - 负载均衡: HAProxy, Traefik
   - 消息队列: RabbitMQ, Kafka
   - 安全工具: Vault, Certbot, Fail2ban

2. **搜索功能**
   - 实时搜索教程标题和描述
   - 热门搜索提示

3. **教程详情页**
   - 步骤式展示 (Step 1, Step 2...)
   - 每步包含: 说明文字 + 代码块
   - 代码可一键复制
   - 难度等级标签
   - 预估完成时间

4. **收藏功能** (本地存储)
   - 收藏感兴趣的教程

### 数据结构

```typescript
interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  steps: TutorialStep[];
  tags: string[];
}

interface TutorialStep {
  step: number;
  title: string;
  content: string;
  code?: string;
  codeLanguage?: string;
}
```

## 4. 验收标准

- [ ] 首页显示分类网格
- [ ] 点击分类显示该分类下的教程列表
- [ ] 搜索功能正常工作
- [ ] 教程详情页正确显示所有步骤
- [ ] 代码块可一键复制
- [ ] 响应式布局在各尺寸正常显示
- [ ] 暗色主题视觉统一
- [ ] 页面加载无明显卡顿
- [ ] 无控制台错误