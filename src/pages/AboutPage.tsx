import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  // 使用ThemeContext
  const { theme } = useTheme();

  return (
    <div className={`about-page ${theme}`}>
      <h1>关于本项目</h1>
      <div className="about-content">
        <h2>项目目标</h2>
        <p>本项目旨在展示2025-2026年前端面试中的高频考点，包括：</p>
        <ul>
          <li>React Hooks (useState, useEffect, useRef, useTransition, useDeferredValue)</li>
          <li>Context API 与 Provider 模式</li>
          <li>自定义 Hook 设计</li>
          <li>路由懒加载</li>
          <li>Vite 配置优化</li>
          <li>环境变量管理</li>
          <li>React 18 新特性</li>
        </ul>

        <h2>技术栈</h2>
        <ul>
          <li>React 19</li>
          <li>TypeScript</li>
          <li>Vite 7</li>
          <li>React Router DOM</li>
        </ul>

        <h2>项目结构</h2>
        <ul>
          <li><code>src/components/</code> - 组件目录</li>
          <li><code>src/contexts/</code> - Context API 目录</li>
          <li><code>src/hooks/</code> - 自定义 Hook 目录</li>
          <li><code>src/pages/</code> - 页面组件目录</li>
          <li><code>src/utils/</code> - 工具函数目录</li>
        </ul>
      </div>


    </div>
  );
};

export default AboutPage;
