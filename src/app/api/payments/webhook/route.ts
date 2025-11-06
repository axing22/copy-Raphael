import { NextRequest, NextResponse } from 'next/server';
import { CREEM_CONFIG } from '@/lib/payments/config';
import { headers } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = headers().get('creem-signature');

    // 验证 Webhook 签名
    if (!signature) {
      console.error('Missing Creem signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // 在实际应用中，你需要验证签名
    // const event = Creem.webhooks.constructEvent(
    //   body,
    //   signature,
    //   CREEM_CONFIG.webhookSecret
    // );

    // 模拟 Webhook 事件处理
    let event;
    try {
      event = JSON.parse(body);
    } catch (error) {
      console.error('Invalid webhook payload:', error);
      return NextResponse.json(
        { error: 'Invalid payload' },
        { status: 400 }
      );
    }

    console.log('收到 Creem Webhook 事件:', event);

    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data);
        break;

      case 'invoice.payment_succeeded':
        await handleInvoicePaymentSucceeded(event.data);
        break;

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data);
        break;

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data);
        break;

      default:
        console.log('未处理的 Webhook 事件类型:', event.type);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Webhook 处理失败:', error);
    return NextResponse.json(
      { error: 'Webhook 处理失败' },
      { status: 500 }
    );
  }
}

async function handleCheckoutSessionCompleted(session: any) {
  console.log('支付会话完成:', session);

  // 在这里你需要：
  // 1. 验证支付状态
  // 2. 更新用户订阅状态
  // 3. 发送确认邮件
  // 4. 记录支付历史

  // 示例：更新数据库中的用户订阅
  // await updateUserSubscription(session.customerEmail, {
  //   planId: session.metadata.planId,
  //   status: 'active',
  //   subscriptionId: session.subscription,
  //   currentPeriodEnd: session.current_period_end,
  // });
}

async function handleInvoicePaymentSucceeded(invoice: any) {
  console.log('发票支付成功:', invoice);

  // 处理续费成功
  // 可以发送续费确认邮件等
}

async function handleInvoicePaymentFailed(invoice: any) {
  console.log('发票支付失败:', invoice);

  // 处理支付失败
  // 可以发送支付失败提醒邮件等
}

async function handleSubscriptionDeleted(subscription: any) {
  console.log('订阅已取消:', subscription);

  // 处理订阅取消
  // 更新用户状态为免费用户
  // await cancelUserSubscription(subscription.customer);
}