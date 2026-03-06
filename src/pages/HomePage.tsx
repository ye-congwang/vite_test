import React, { useState, useEffect, useTransition, useDeferredValue } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useCountdown } from '../hooks/useCountdown';
import './HomePage.css';

const HomePage: React.FC = () => {
  // 使用ThemeContext
  const { theme, setTheme } = useTheme();
  
  // 使用useState管理计数器
  const [count, setCount] = useState<number>(0);
  
  // 使用useEffect模拟数据加载
  const [data, setData] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // 使用useTransition处理并发更新
  const [isPending, startTransition] = useTransition();
  
  // 使用useDeferredValue延迟处理
  const deferredCount = useDeferredValue(count);
  
  // 使用自定义Hook：useCountdown
  const { time, isRunning, start, pause, reset } = useCountdown(60, () => {
    alert('倒计时完成！');
  });

  // 模拟数据加载
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      // 模拟网络请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(Array.from({ length: 1000 }, (_, i) => i + 1));
      setIsLoading(false);
    };
    fetchData();
  }, []);

  // 处理计数器增加
  const handleIncrement = () => {
    startTransition(() => {
      setCount(count + 1);
    });
  };

  // 切换主题
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`home-page ${theme}`}>
      <h1>前端面试高频考点演示</h1>
      
      {/* 主题切换 */}
      <div className="theme-toggle">
        <button onClick={toggleTheme}>
          切换到{theme === 'light' ? '深色' : '浅色'}主题
        </button>
      </div>

      {/* 计数器示例 */}
      <div className="counter">
        <h2>计数器 (useState + useTransition)</h2>
        <p>当前值: {count}</p>
        <p>延迟值: {deferredCount}</p>
        <p>是否 pending: {isPending ? '是' : '否'}</p>
        <button onClick={handleIncrement}>增加</button>
      </div>

      {/* 倒计时示例 */}
      <div className="countdown">
        <h2>倒计时 (自定义Hook)</h2>
        <p>剩余时间: {time} 秒</p>
        <div className="countdown-controls">
          <button onClick={start} disabled={isRunning}>开始</button>
          <button onClick={pause} disabled={!isRunning}>暂停</button>
          <button onClick={reset}>重置</button>
        </div>
      </div>

      {/* 数据加载示例 */}
      <div className="data-loading">
        <h2>数据加载 (useEffect)</h2>
        {isLoading ? (
          <p>加载中...</p>
        ) : (
          <div className="data-list">
            {data.slice(0, 10).map(item => (
              <div key={item} className="data-item">{item}</div>
            ))}
            <p>共 {data.length} 条数据</p>
          </div>
        )}
      </div>


    </div>
  );
};

export default HomePage;
