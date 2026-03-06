import { useState, useEffect, useRef } from 'react';

/**
 * 自定义Hook：倒计时功能
 * @param initialTime 初始时间（秒）
 * @param onComplete 倒计时完成回调
 * @returns 倒计时状态和控制方法
 */
export const useCountdown = (initialTime: number, onComplete?: () => void) => {
  const [time, setTime] = useState<number>(initialTime);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 开始倒计时
  const start = () => {
    setIsRunning(true);
  };

  // 暂停倒计时
  const pause = () => {
    setIsRunning(false);
  };

  // 重置倒计时
  const reset = () => {
    setIsRunning(false);
    setTime(initialTime);
  };

  // 倒计时逻辑
  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 1) {
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            setIsRunning(false);
            onComplete?.();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // 清理函数
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, time, onComplete, initialTime]);

  return {
    time,
    isRunning,
    start,
    pause,
    reset,
  };
};
