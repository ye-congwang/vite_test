import React, { createContext, useContext, useState, ReactNode } from 'react';

// 定义主题类型
type Theme = 'light' | 'dark';

// 定义Context类型
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// 创建Context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 定义Provider props
interface ThemeProviderProps {
  children: ReactNode;
}

// 创建Provider组件
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // 使用useState管理主题状态
  const [theme, setTheme] = useState<Theme>('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 创建自定义Hook，用于在组件中使用ThemeContext
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
