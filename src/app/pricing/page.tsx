'use client'

import React, { useState } from 'react';
import { Check, X, Sparkles, Star, Crown, Zap, Loader2 } from 'lucide-react';
import { subscribeToPlan } from '@/lib/payments/creem-client';

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  icon: React.ReactNode;
  features: {
    text: string;
    included: boolean;
  }[];
  buttonText: string;
  popular?: boolean;
  planId?: string; // 添加 planId 用于支付
}

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(true);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 处理订阅支付
  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId);
    setError(null);

    try {
      await subscribeToPlan(planId);
    } catch (err) {
      console.error('订阅失败:', err);
      setError(err instanceof Error ? err.message : '订阅失败，请稍后重试');
    } finally {
      setLoadingPlan(null);
    }
  };

  // 处理免费套餐
  const handleFreePlan = () => {
    // 跳转到主页开始使用
    window.location.href = '/';
  };

  const pricingPlans: PricingPlan[] = [
    {
      name: '免费',
      price: '免费',
      description: '非常适合入门',
      icon: <Sparkles className="w-6 h-6" />,
      features: [
        { text: '10积分/天', included: true },
        { text: '生成速度慢', included: true },
        { text: '基础功能', included: true },
        { text: '社区支持', included: true },
        { text: '图片包含水印', included: true },
        { text: '商业用途', included: false },
        { text: '无广告', included: false },
        { text: '快速生成', included: false },
        { text: '高清图片', included: false },
        { text: 'API访问', included: false },
      ],
      buttonText: '开始使用',
    },
    {
      name: '高级',
      price: isYearly ? '¥29/月' : '¥39/月',
      description: '',
      icon: <Star className="w-6 h-6" />,
      planId: isYearly ? 'premium_yearly' : 'premium_monthly',
      features: [
        { text: '2,000积分/月', included: true },
        { text: '无限图片生成', included: true },
        { text: '快速生成（速度快5倍）', included: true },
        { text: '无广告', included: true },
        { text: '无水印', included: true },
        { text: '快速AI照片编辑器（速度快2倍）', included: true },
        { text: '商业用途', included: true },
        { text: '邮件支持', included: true },
        { text: '高清图片', included: false },
        { text: 'API访问', included: false },
      ],
      buttonText: '升级到高级版',
    },
    {
      name: '终极',
      price: isYearly ? '¥59/月' : '¥79/月',
      description: '最受欢迎',
      icon: <Crown className="w-6 h-6" />,
      popular: true,
      planId: isYearly ? 'ultimate_yearly' : 'ultimate_monthly',
      features: [
        { text: '5,000积分/月', included: true },
        { text: '无限图片生成', included: true },
        { text: '最快生成速度', included: true },
        { text: '🔥即时AI照片编辑器（速度快5倍）', included: true },
        { text: '无广告', included: true },
        { text: '无水印', included: true },
        { text: '高级优化功能', included: true },
        { text: '私密生成', included: true },
        { text: '✨高清图片生成', included: true },
        { text: '新功能抢先体验', included: true },
        { text: '商业用途', included: true },
        { text: '优先支持', included: true },
        { text: 'API访问', included: true },
      ],
      buttonText: '升级到终极版',
    },
  ];

  const faqs = [
    {
      question: '为什么要订阅？',
      answer: '订阅可以让你获得更快的生成速度、更多积分、无水印体验以及商业使用权限。高级和终极用户还能享受独家功能和优先支持。'
    },
    {
      question: '我可以升级或取消吗？',
      answer: '是的，你可以随时升级或取消你的订阅。升级立即生效，取消将在当前计费周期结束后生效。'
    },
    {
      question: '我可以退款吗？',
      answer: '我们提供30天无条件退款保证。如果你对服务不满意，可以在购买后30天内申请全额退款。'
    },
    {
      question: '你们会涨价吗？',
      answer: '我们承诺不会在现有订阅周期内涨价。如果未来调整价格，只会对新订阅生效，现有用户将保持当前价格。'
    },
    {
      question: '如果我订阅，图片质量会更高吗？',
      answer: '是的！终极用户可以享受高清图片生成功能，图片分辨率和质量都会显著提升。'
    },
    {
      question: '如果我订阅，还会收到"流量过多"的消息吗？',
      answer: '付费用户享有更高的积分限制和无限图片生成，大大减少了流量限制的影响。终极用户几乎不会遇到流量限制。'
    },
    {
      question: '我可以使用该产品获得帮助吗？',
      answer: '所有用户都可以获得社区支持，付费用户还可以享受邮件支持，终极用户获得优先支持服务。'
    },
    {
      question: '企业版是做什么用的？',
      answer: '企业版为团队提供定制化解决方案，包括API访问、私有部署、定制功能和企业级支持。请联系我们的销售团队了解更多。'
    },
    {
      question: '我必须是订阅用户才能商业使用图片吗？',
      answer: '是的，只有付费订阅用户才能将生成的图片用于商业用途。免费用户生成的图片仅限个人使用。'
    },
    {
      question: '我的订阅包含API访问吗？',
      answer: '只有终极用户才包含API访问权限，允许将我们的AI图片生成功能集成到你自己的应用中。'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Raphael AI</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-300 hover:text-white transition">首页</a>
              <a href="/pricing" className="text-white font-medium">定价</a>
              <a href="/#features" className="text-gray-300 hover:text-white transition">功能</a>
              <a href="/#faq" className="text-gray-300 hover:text-white transition">常见问题</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-300 hover:text-white transition">登录</button>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
                开始使用
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            选择您的套餐
          </h1>
          <p className="text-xl text-gray-300 mb-12">
            通过更快的生成速度和商业用途，充分利用 Raphael AI 的优势
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-16">
            <span className={`text-lg ${!isYearly ? 'text-white' : 'text-gray-400'}`}>按月计费</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isYearly ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ${isYearly ? 'text-white' : 'text-gray-400'}`}>
              按年计费
              <span className="ml-2 text-sm text-green-400 font-medium">省20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-gray-800 rounded-2xl p-8 border-2 ${
                plan.popular
                  ? 'border-gradient-to-r from-blue-500 to-purple-600 shadow-xl'
                  : 'border-gray-700'
              } hover:shadow-2xl transition-all duration-300 hover:scale-105`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    最受欢迎
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600'
                      : 'bg-gray-700'
                  }`}>
                    {plan.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-4xl font-bold mb-2">{plan.price}</p>
                {plan.description && (
                  <p className="text-gray-400">{plan.description}</p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  if (plan.planId) {
                    handleSubscribe(plan.planId);
                  } else {
                    handleFreePlan();
                  }
                }}
                disabled={loadingPlan === plan.planId}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all flex items-center justify-center ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 disabled:opacity-50'
                    : 'bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-50'
                }`}
              >
                {loadingPlan === plan.planId ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    处理中...
                  </>
                ) : (
                  plan.buttonText
                )}
              </button>
            </div>
          ))}
        </div>

        {/* 错误消息显示 */}
        {error && (
          <div className="mt-8 max-w-4xl mx-auto">
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-6 py-4 rounded-lg">
              <p className="font-medium">订阅失败</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-700">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">常见问题</h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-blue-400">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12">
            <h2 className="text-3xl font-bold mb-4">准备开始了吗？</h2>
            <p className="text-xl mb-8 text-blue-100">
              全球首个无限制免费AI图片生成器，由FLUX.1-Dev驱动。无需注册，无限制。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                免费开始使用
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition">
                联系销售
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Raphael AI</span>
              </div>
              <p className="text-gray-400">专业的AI图片生成平台</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">产品</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">功能</a></li>
                <li><a href="#" className="hover:text-white transition">定价</a></li>
                <li><a href="#" className="hover:text-white transition">API</a></li>
                <li><a href="#" className="hover:text-white transition">企业版</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">公司</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">关于我们</a></li>
                <li><a href="#" className="hover:text-white transition">博客</a></li>
                <li><a href="#" className="hover:text-white transition">招聘</a></li>
                <li><a href="#" className="hover:text-white transition">联系我们</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">法律</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">隐私政策</a></li>
                <li><a href="#" className="hover:text-white transition">服务条款</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie政策</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Raphael AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}