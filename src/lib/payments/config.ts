export interface CreemConfig {
  publishableKey: string;
  secretKey: string;
  webhookSecret: string;
  isProduction: boolean;
}

export interface PricePlan {
  id: string;
  name: string;
  amount: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  popular?: boolean;
}

export const CREEM_CONFIG: CreemConfig = {
  publishableKey: process.env.NEXT_PUBLIC_CREEM_PUBLISHABLE_KEY || '',
  secretKey: process.env.CREEM_SECRET_KEY || '',
  webhookSecret: process.env.CREEM_WEBHOOK_SECRET || '',
  isProduction: process.env.NODE_ENV === 'production',
};

export const PRICE_PLANS: Record<string, PricePlan> = {
  premium_monthly: {
    id: 'premium_monthly',
    name: '高级版 - 按月',
    amount: 3900, // ¥39.00 in cents
    currency: 'cny',
    interval: 'month',
    features: [
      '2,000积分/月',
      '无限图片生成',
      '快速生成（速度快5倍）',
      '无广告',
      '无水印',
      '快速AI照片编辑器（速度快2倍）',
      '商业用途',
      '邮件支持',
    ],
  },
  premium_yearly: {
    id: 'premium_yearly',
    name: '高级版 - 按年',
    amount: 2900, // ¥29.00 in cents
    currency: 'cny',
    interval: 'year',
    features: [
      '2,000积分/月',
      '无限图片生成',
      '快速生成（速度快5倍）',
      '无广告',
      '无水印',
      '快速AI照片编辑器（速度快2倍）',
      '商业用途',
      '邮件支持',
    ],
  },
  ultimate_monthly: {
    id: 'ultimate_monthly',
    name: '终极版 - 按月',
    amount: 7900, // ¥79.00 in cents
    currency: 'cny',
    interval: 'month',
    features: [
      '5,000积分/月',
      '无限图片生成',
      '最快生成速度',
      '🔥即时AI照片编辑器（速度快5倍）',
      '无广告',
      '无水印',
      '高级优化功能',
      '私密生成',
      '✨高清图片生成',
      '新功能抢先体验',
      '商业用途',
      '优先支持',
      'API访问',
    ],
    popular: true,
  },
  ultimate_yearly: {
    id: 'ultimate_yearly',
    name: '终极版 - 按年',
    amount: 5900, // ¥59.00 in cents
    currency: 'cny',
    interval: 'year',
    features: [
      '5,000积分/月',
      '无限图片生成',
      '最快生成速度',
      '🔥即时AI照片编辑器（速度快5倍）',
      '无广告',
      '无水印',
      '高级优化功能',
      '私密生成',
      '✨高清图片生成',
      '新功能抢先体验',
      '商业用途',
      '优先支持',
      'API访问',
    ],
    popular: true,
  },
};

export function getPlanById(planId: string): PricePlan | null {
  return PRICE_PLANS[planId] || null;
}

export function formatPrice(amount: number, currency: string): string {
  const formatter = new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 0,
  });

  return formatter.format(amount / 100);
}