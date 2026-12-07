# Album

轻量级摄影图片管理 Web 应用（类 Eagle），纯前端 + 本地 IndexedDB 存储，架构上预留 NAS / 远端后端接入能力。

> 当前状态：**工程骨架 + 图片库页面**。已完成基础架构、路由、核心类型、存储层抽象，以及按设计稿实现的图片库（Library）页面；其余页面仍为占位，图片导入、持久化查询等业务逻辑待后续设计稿逐个接入。

## 技术栈

| 能力 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript |
| 构建 | Vite |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`） |
| 状态管理 | Zustand |
| 本地数据库 | Dexie.js（IndexedDB） |
| 图标 | Lucide React |
| 路由 | React Router |
| 工具 | clsx + tailwind-merge（`cn` 类名合并） |

## 快速开始

```bash
npm install
npm run dev        # 本地开发
npm run build      # 类型检查 + 生产构建
npm run preview    # 预览生产构建
npm run typecheck  # 仅类型检查
npm run lint       # ESLint
```

路径别名：`@/` 指向 `src/`（已在 `vite.config.ts` 与 `tsconfig.app.json` 中配置）。

## 目录结构

```text
src/
├── main.tsx              # 应用入口，挂载 React
├── App.tsx               # 根组件，注入路由
├── index.css             # Tailwind 入口与全局设计令牌
├── vite-env.d.ts         # Vite 类型声明
│
├── assets/               # 静态资源（图片、字体等）
├── components/           # 公共 UI 组件
│   └── ui/               # 与业务无关的基础原子组件
├── layouts/              # 页面布局（RootLayout 等全局框架）
├── pages/                # 页面，只做组合，不写业务逻辑
├── routes/               # 路由配置与路径常量
├── features/             # 业务功能模块（按领域划分）
│   ├── photo-library/    # 图片管理
│   ├── folders/          # 文件夹管理
│   ├── photo-import/     # 图片导入
│   ├── photo-preview/    # 图片预览
│   ├── photo-browsing/   # 浏览布局（网格 / 瀑布流 / 自适应）
│   ├── photo-search/     # 搜索与筛选
│   ├── favorites/        # 收藏管理
│   └── tags/             # 标签管理
├── store/                # 全局状态（Zustand）
├── services/             # 数据存储与业务服务（与 UI 无关）
│   ├── db/               # Dexie 数据库与表结构
│   └── storage/          # 图片资源存储抽象（本地 / 未来 NAS）
├── hooks/                # 跨模块复用的自定义 Hooks
├── types/                # TypeScript 核心类型定义
└── utils/                # 通用工具函数
```

## 各目录职责

- **pages**：路由级页面，负责把 features 中的模块组装成页面，不直接访问数据库。
- **features**：业务功能模块，按领域独立演进；每个模块可自带 `components/`、`hooks/`、`api.ts`，模块之间不互相引用内部实现。
- **components**：跨页面复用的组件；`ui/` 只放与业务无关的基础组件。
- **layouts**：页面级布局框架（侧边栏、顶栏、内容区等）。
- **routes**：`createBrowserRouter` 路由表与 `ROUTES` 路径常量，路径禁止在页面中硬编码。
- **store**：跨页面共享的全局状态（如浏览布局偏好）；业务数据尽量由 features + services 管理，避免全局状态膨胀。
- **services**：数据与业务服务层。`db/` 定义 Dexie 表结构与索引，`storage/` 封装图片二进制资源的读写抽象。页面与 features 只依赖接口，不直接操作 Dexie。
- **hooks**：与业务无关、可复用的 Hooks（如 `useDebouncedValue`）。
- **types**：全局核心类型（`Photo`、`Folder`、`Tag`、查询条件、存储接口等），是所有层共享的契约。
- **utils**：纯函数工具（类名合并、格式化、ID 生成）。

## 分层与依赖方向

```text
pages ──► features ──► services ──► IndexedDB / NAS API
  │           │            │
  └───────────┴────────────┴──► types（共享类型，最底层，不依赖任何层）
```

约束：

1. 页面与组件不直接调用 Dexie，所有数据访问经 `services`。
2. 跨模块复用的 UI 放 `components`，领域内组件留在对应 `features/<module>/components`。
3. 全局只放「跨页面共享」的状态，业务数据通过 services 获取。
4. 新增依赖需说明用途，避免为单一功能引入重型库。

## 核心数据模型

定义见 `src/types/`：

- `Photo`：图片元数据（尺寸、大小、所属文件夹、标签、收藏状态、拍摄 / 导入时间、存储键等），不持有 Blob，便于切换存储。
- `PhotoAsset`：图片二进制记录（原图 / 缩略图），本地存储时使用。
- `Folder`：支持多级嵌套的文件夹。
- `Tag`：标签及其颜色。
- `PhotoQuery` / `PhotoFilter` / `SortOption`：搜索、筛选、排序参数。
- `BrowseLayout`：`grid | masonry | justified` 三种浏览布局。

## 存储层与 NAS 演进

`src/types/storage.ts` 定义了 `ImageStore`（二进制资源）与 `PhotoRepository`（元数据）两个接口：

- 当前：本地实现基于 Dexie（`src/services/db/database.ts`）。
- 未来：实现同一接口的 NAS / HTTP 适配器，业务层无需修改。

表结构版本在 `AlbumDatabase` 中管理，变更时递增 `version` 并保留历史版本迁移。

## 后续开发约定

1. 每张 UI 设计稿对应实现一个页面 / 模块，在现有结构上增量开发，不推翻已有分层与目录。
2. 页面样式统一使用 Tailwind 与 `cn()`；设计令牌在 `src/index.css` 的 `@theme` 中集中维护。
3. 新增路由时同步更新 `src/routes/paths.ts` 与路由表。
4. 新增类型统一从 `@/types` 导出。
