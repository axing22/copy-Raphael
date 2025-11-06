import { CREEM_CONFIG, PricePlan, getPlanById } from './config';

export interface CreemCheckoutOptions {
  planId: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}

export interface CreemPaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed' | 'canceled';
  customerEmail?: string;
  planId: string;
  metadata?: Record<string, string>;
  createdAt: string;
}

/**
 * 创建 Creem 支付会话
 * 这个函数会在客户端调用我们的后端 API
 */
export async function createPaymentSession(options: CreemCheckoutOptions): Promise<{
  sessionId: string;
  checkoutUrl: string;
}> {
  try {
    const response = await fetch('/api/payments/create-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(options),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || '创建支付会话失败');
    }

    return await response.json();
  } catch (error) {
    console.error('Creem payment session creation failed:', error);
    throw error;
  }
}

/**
 * 跳转到 Creem 支付页面
 */
export async function redirectToCheckout(sessionId: string): Promise<void> {
  try {
    // 假设 Creem 提供了一个 JavaScript SDK
    // 这里我们需要根据实际的 Creem SDK 来调整
    const checkoutUrl = `https://checkout.creem.io/pay/${sessionId}`;
    window.location.href = checkoutUrl;
  } catch (error) {
    console.error('Failed to redirect to checkout:', error);
    throw error;
  }
}

/**
 * 完整的支付流程：创建会话并跳转
 */
export async function startPayment(options: CreemCheckoutOptions): Promise<void> {
  try {
    const { sessionId } = await createPaymentSession(options);
    await redirectToCheckout(sessionId);
  } catch (error) {
    console.error('Payment flow failed:', error);
    throw error;
  }
}

/**
 * 检查支付状态
 */
export async function checkPaymentStatus(sessionId: string): Promise<CreemPaymentIntent | null> {
  try {
    const response = await fetch(`/api/payments/status/${sessionId}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('无法获取支付状态');
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to check payment status:', error);
    return null;
  }
}

/**
 * 简化的支付函数，用于定价页面
 */
export async function subscribeToPlan(
  planId: string,
  customerEmail?: string
): Promise<void> {
  const plan = getPlanById(planId);
  if (!plan) {
    throw new Error('无效的套餐ID');
  }

  const options: CreemCheckoutOptions = {
    planId,
    successUrl: `${window.location.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${window.location.origin}/pricing?canceled=true`,
    customerEmail,
    metadata: {
      plan_name: plan.name,
      plan_interval: plan.interval,
    },
  };

  await startPayment(options);
}

// 假设的 Creem SDK 初始化（根据实际 SDK 调整）
export function initializeCreemSDK(): void {
  if (typeof window !== 'undefined' && CREEM_CONFIG.publishableKey) {
    // 假设 Creem 提供了类似的 SDK
    // window.Creem = window.Creem || {};
    // window.Creem.setPublishableKey(CREEM_CONFIG.publishableKey);
  }
}