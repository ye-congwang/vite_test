# 前端面试高频考点演示项目

本项目旨在展示2025-2026年前端面试中的高频考点，基于Vite + React + TypeScript技术栈实现。

## 技术栈

- React 19
- TypeScript
- Vite 7
- React Router DOM

## 项目结构

```
src/
├── components/         # 组件目录
├── contexts/          # Context API 目录
├── hooks/             # 自定义 Hook 目录
├── pages/             # 页面组件目录
├── utils/             # 工具函数目录
├── App.css            # 应用样式
├── App.tsx            # 应用主组件
├── main.tsx           # 应用入口
└── index.css          # 全局样式
```

## 高频考点清单

1. **React Hooks**
   - useState: 状态管理
   - useEffect: 副作用处理
   - useRef: 引用 DOM 元素
   - useTransition: 并发更新
   - useDeferredValue: 延迟处理

2. **Context API 与 Provider 模式**
   - 主题管理示例

3. **自定义 Hook 设计**
   - useCountdown: 倒计时功能

4. **路由懒加载**
   - 使用 React.lazy 和 Suspense 实现

5. **Vite 配置优化**
   - 路径别名配置
   - 代码分割
   - 构建优化

6. **环境变量管理**
   - Vite 环境变量配置

7. **React 18 新特性**
   - 并发模式
   - Suspense for Data Fetching

## 安装与运行

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目特点

- **结构清晰**: 遵循主流 Vite + React 项目目录规范
- **注释完善**: 关键代码处添加详细注释，标明对应考点
- **考点覆盖全面**: 涵盖2025-2026年前端面试高频考点
- **现代化技术栈**: 使用最新稳定版本的 React、TypeScript 和 Vite
- **性能优化**: 包含 Vite 构建优化配置

## 注意事项

- 本项目不使用第三方 UI 框架，以突出 React 核心能力
- 保持项目轻量，不引入不必要的依赖项
- 使用最新语法，避免使用已被弃用的功能
