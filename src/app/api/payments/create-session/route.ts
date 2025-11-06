import { NextRequest, NextResponse } from 'next/server';
import { CREEM_CONFIG, PRICE_PLANS, getPlanById } from '@/lib/payments/config';

// 模拟 Creem API 调用 (在实际使用中，你需要安装并使用 Creem 的官方 SDK)
// npm install @creem/node
// import Creem from '@creem/node';

interface CreateSessionRequest {
  planId: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateSessionRequest = await request.json();
    const { planId, successUrl, cancelUrl, customerEmail, metadata } = body;

    // 验证请求参数
    if (!planId || !successUrl || !cancelUrl) {
      return NextResponse.json(
        { error: '缺少必要的参数' },
        { status: 400 }
      );
    }

    // 验证套餐是否存在
    const plan = getPlanById(planId);
    if (!plan) {
      return NextResponse.json(
        { error: '无效的套餐ID' },
        { status: 400 }
      );
    }

    // 验证 Creem 配置
    if (!CREEM_CONFIG.secretKey) {
      console.error('Creem secret key not configured');
      return NextResponse.json(
        { error: '支付服务未正确配置' },
        { status: 500 }
      );
    }

    // 在实际应用中，这里会调用 Creem API 创建支付会话
    // const creem = new Creem(CREEM_CONFIG.secretKey);
    // const session = await creem.checkout.sessions.create({
    //   payment_method_types: ['card'],
    //   line_items: [{
    //     price_data: {
    //       currency: plan.currency,
    //       product_data: {
    //         name: plan.name,
    //         description: `${plan.name} - ${plan.interval}`,
    //       },
    //       unit_amount: plan.amount,
    //       recurring: {
    //         interval: plan.interval,
    //       },
    //     },
    //     quantity: 1,
    //   }],
    //   mode: 'subscription',
    //   success_url: successUrl,
    //   cancel_url: cancelUrl,
    //   customer_email: customerEmail,
    //   metadata: {
    //     planId,
    //     ...metadata,
    //   },
    // });

    // 模拟支付会话创建
    const mockSession = {
      sessionId: `cs_test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      checkoutUrl: `https://checkout.creem.io/pay/mock_session_${Date.now()}`,
    };

    console.log('创建支付会话成功:', {
      sessionId: mockSession.sessionId,
      planId,
      planName: plan.name,
      amount: plan.amount,
      currency: plan.currency,
      customerEmail,
    });

    return NextResponse.json({
      sessionId: mockSession.sessionId,
      checkoutUrl: mockSession.checkoutUrl,
    });

  } catch (error) {
    console.error('创建支付会话失败:', error);
    return NextResponse.json(
      { error: '创建支付会话失败，请稍后重试' },
      { status: 500 }
    );
  }
}