# 中国国际航空公司介绍演示文稿 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A[React应用] --> B[幻灯片组件]
        A --> C[导航组件]
        A --> D[动画系统]
    end

    subgraph "数据层"
        E[静态数据] --> F[幻灯片内容]
        E --> G[图片资源]
    end

    subgraph "构建工具"
        H[Vite] --> I[开发服务器]
        H --> J[生产构建]
    end
```

## 2. 技术栈说明

- **前端框架**：React 18 + TypeScript
- **样式方案**：Tailwind CSS 3
- **构建工具**：Vite
- **动画库**：Framer Motion
- **图标**：内联SVG
- **图片处理**：CSS背景图 + 图片API生成

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 演示文稿主页面 |

## 4. 项目结构

```
/workspace/airchina-presentation/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── components/
    │   ├── Presentation.tsx
    │   ├── Slide.tsx
    │   ├── Navigation.tsx
    │   └── ProgressBar.tsx
    ├── slides/
    │   ├── CoverSlide.tsx
    │   ├── IntroSlide.tsx
    │   ├── HistorySlide.tsx
    │   ├── FleetSlide.tsx
    │   ├── NetworkSlide.tsx
    │   ├── BrandSlide.tsx
    │   └── EndSlide.tsx
    ├── data/
    │   └── slideContent.ts
    └── styles/
        └── animations.css
```

## 5. 组件设计

### 5.1 核心组件

**Presentation.tsx**
- 管理幻灯片状态
- 处理键盘事件
- 控制自动播放

**Slide.tsx**
- 幻灯片容器组件
- 处理入场/退场动画

**Navigation.tsx**
- 上一页/下一页按钮
- 页码显示

**ProgressBar.tsx**
- 播放进度指示器

### 5.2 幻灯片组件

每个幻灯片组件独立实现：
- CoverSlide：封面页
- IntroSlide：公司简介
- HistorySlide：发展历程时间轴
- FleetSlide：机队数据可视化
- NetworkSlide：航线网络地图
- BrandSlide：品牌与服务
- EndSlide：结尾页

## 6. 动画系统

使用Framer Motion实现：

- **页面切换**：fade + slide组合动画
- **元素入场**：stagger children效果
- **数据动画**：数字滚动、图表生长
- **交互反馈**：hover scale、tap效果

## 7. 性能优化

- 使用React.lazy懒加载幻灯片组件
- 图片使用CSS背景或API生成
- 动画使用will-change优化
- 关键CSS内联

## 8. 数据定义

```typescript
interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: ContentBlock[];
}

interface ContentBlock {
  type: 'text' | 'stat' | 'timeline' | 'chart' | 'map';
  data: any;
}

const presentationData: SlideData[] = [
  // 7个幻灯片数据
];
```

## 9. 部署方案

- 构建产物为静态文件
- 可部署至任何静态托管服务
- 本地预览使用Vite开发服务器
