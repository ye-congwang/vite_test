import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';

// 路由懒加载
const HomePage = React.lazy(() => import('./pages/HomePage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          {/* 导航栏 */}
          <nav className="navbar">
            <div className="container">
              <Link to="/" className="logo">前端面试考点</Link>
              <div className="nav-links">
                <Link to="/">首页</Link>
                <Link to="/about">关于</Link>
              </div>
            </div>
          </nav>

          {/* 主内容区 */}
          <main className="main-content">
            <Suspense fallback={<div className="loading">加载中...</div>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </Suspense>
          </main>

          {/* 页脚 */}
          <footer className="footer">
            <div className="container">
              <p>© 2026 前端面试考点演示</p>
            </div>
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
