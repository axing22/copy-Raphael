'use client'

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Check, X, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

function PaymentSuccessContent() {
  const [paymentStatus, setPaymentStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      setError('缺少支付会话信息');
      setPaymentStatus('failed');
      return;
    }

    checkPaymentStatus();
  }, [sessionId]);

  const checkPaymentStatus = async () => {
    try {
      const response = await fetch(`/api/payments/status/${sessionId}`);

      if (!response.ok) {
        throw new Error('无法获取支付状态');
      }

      const paymentData = await response.json();

      if (paymentData.status === 'succeeded') {
        setPaymentStatus('success');
        setPaymentDetails(paymentData);
      } else {
        setPaymentStatus('failed');
        setError('支付未成功完成');
      }
    } catch (err) {
      console.error('检查支付状态失败:', err);
      setPaymentStatus('failed');
      setError(err instanceof Error ? err.message : '检查支付状态失败');
    }
  };

  const renderContent = () => {
    switch (paymentStatus) {
      case 'loading':
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
            </div>
            <h1 className="text-3xl font-bold mb-4">确认支付状态...</h1>
            <p className="text-gray-400 mb-8">正在验证您的支付信息，请稍候。</p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-400" />
            </div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              支付成功！
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              恭喜您！订阅已成功激活。
            </p>

            {paymentDetails && (
              <div className="bg-gray-800 rounded-xl p-6 mb-8 max-w-md mx-auto">
                <h3 className="text-lg font-semibold mb-4">订阅详情</h3>
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-400">套餐:</span>
                    <span className="text-white">{paymentDetails.metadata?.plan_name || '高级套餐'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">支付金额:</span>
                    <span className="text-white">
                      ¥{(paymentDetails.amount / 100).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">状态:</span>
                    <span className="text-green-400">已激活</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center"
              >
                开始使用
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/pricing"
                className="border border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
              >
                查看其他套餐
              </Link>
            </div>
          </div>
        );

      case 'failed':
        return (
          <div className="text-center">
            <div className="w-16 h-16 bg-red-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <X className="w-8 h-8 text-red-400" />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-red-400">支付失败</h1>
            <p className="text-xl text-gray-300 mb-8">
              {error || '支付过程中出现问题，请稍后重试。'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center"
              >
                重新选择套餐
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/"
                className="border border-gray-600 text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
              >
                返回首页
              </Link>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Raphael AI</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-300 hover:text-white transition">首页</Link>
              <Link href="/pricing" className="text-white font-medium">定价</Link>
              <Link href="/#features" className="text-gray-300 hover:text-white transition">功能</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {renderContent()}

          {/* 额外信息 */}
          {paymentStatus === 'success' && (
            <div className="mt-16 text-center">
              <h2 className="text-2xl font-bold mb-8">接下来您可以：</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-800 rounded-xl p-6">
                  <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">生成高质量图片</h3>
                  <p className="text-gray-400 text-sm">
                    使用更快的生成速度和更高的图片质量
                  </p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6">
                  <div className="w-12 h-12 bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">商业用途授权</h3>
                  <p className="text-gray-400 text-sm">
                    将生成的图片用于商业项目，无水印
                  </p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6">
                  <div className="w-12 h-12 bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">优先支持服务</h3>
                  <p className="text-gray-400 text-sm">
                    获得快速的技术支持和问题解答
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>加载中...</p>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}