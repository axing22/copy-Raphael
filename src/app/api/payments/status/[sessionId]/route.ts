import { NextRequest, NextResponse } from 'next/server';
import { CREEM_CONFIG, getPlanById } from '@/lib/payments/config';

export async function GET(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const sessionId = params.sessionId;

    if (!sessionId) {
      return NextResponse.json(
        { error: '缺少会话ID' },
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

    // 在实际应用中，这里会调用 Creem API 查询支付状态
    // const creem = new Creem(CREEM_CONFIG.secretKey);
    // const session = await creem.checkout.sessions.retrieve(sessionId);

    // 模拟支付状态查询
    // 这里你可以根据 session ID 从数据库查询，或者调用 Creem API
    const mockPaymentIntent = {
      id: sessionId,
      amount: 3900, // 示例金额
      currency: 'cny',
      status: 'succeeded', // 或 'pending', 'failed', 'canceled'
      customerEmail: 'user@example.com',
      planId: 'premium_monthly',
      metadata: {
        plan_name: '高级版 - 按月',
        plan_interval: 'month',
      },
      createdAt: new Date().toISOString(),
    };

    // 从会话ID获取套餐信息
    const plan = getPlanById(mockPaymentIntent.planId);
    if (!plan) {
      console.error('Invalid plan ID in payment session:', mockPaymentIntent.planId);
    }

    console.log('查询支付状态:', {
      sessionId,
      status: mockPaymentIntent.status,
      planId: mockPaymentIntent.planId,
      amount: mockPaymentIntent.amount,
    });

    return NextResponse.json(mockPaymentIntent);

  } catch (error) {
    console.error('查询支付状态失败:', error);
    return NextResponse.json(
      { error: '无法获取支付状态' },
      { status: 500 }
    );
  }
}