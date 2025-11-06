'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// 翻译数据
const translations = {
  zh: {
    brand: 'Raphael AI',
    login: '登录',
    getStarted: '开始使用',
    home: '首页',
    pricing: '定价',
    features: '功能',
    partners: '合作伙伴',
    faq: '常见问题',
    title: 'Raphael AI',
    subtitle: '在几秒钟内创建令人惊叹的 AI 生成图像',
    generatorTitle: 'AI 图片生成器',
    generatorSubtitle: '输入您的创意描述，让 AI 为您生成独特的图像',
    promptHint: '您想看到什么？',
    generate: '生成',
    generating: '生成中...',
    choosePlan: '选择您的套餐',
    free: '免费',
    premium: '高级',
    ultimate: '终极',
    monthly: '按月计费',
    yearly: '按年计费',
    savings: '省20%',
    getStartedFree: '开始使用',
    upgradeToPremium: '升级到高级版',
    upgradeToUltimate: '升级到终极版',
    // 更多翻译可以在这里添加
  },
  en: {
    brand: 'Raphael AI',
    login: 'Login',
    getStarted: 'Get Started',
    home: 'Home',
    pricing: 'Pricing',
    features: 'Features',
    partners: 'Partners',
    faq: 'FAQ',
    title: 'Raphael AI',
    subtitle: 'Create stunning AI-generated images in seconds',
    generatorTitle: 'AI Image Generator',
    generatorSubtitle: 'Enter your creative description and let AI generate unique images for you',
    promptHint: 'What do you want to see?',
    generate: 'Generate',
    generating: 'Generating...',
    choosePlan: 'Choose Your Plan',
    free: 'Free',
    premium: 'Premium',
    ultimate: 'Ultimate',
    monthly: 'Monthly Billing',
    yearly: 'Yearly Billing',
    savings: 'Save 20%',
    getStartedFree: 'Get Started',
    upgradeToPremium: 'Upgrade to Premium',
    upgradeToUltimate: 'Upgrade to Ultimate',
    // 更多翻译可以在这里添加
  }
};

export type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');

  useEffect(() => {
    // 从本地存储获取语言设置
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'zh' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.zh] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}