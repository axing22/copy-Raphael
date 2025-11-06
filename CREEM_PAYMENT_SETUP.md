# Creem 支付集成设置指南

本文档详细说明了如何为您的 AI 图片生成器集成 Creem 支付功能。

## 🚀 快速开始

### 1. 创建 Creem 账户

1. 访问 [Creem 官网](https://creem.io)
2. 注册账户并完成身份验证
3. 在控制台中获取 API 密钥

### 2. 配置环境变量

在 `.env.local` 文件中添加以下配置：

```env
# Creem 支付配置
NEXT_PUBLIC_CREEM_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CREEM_SECRET_KEY=sk_test_your_secret_key_here
CREEM_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

### 3. 安装 Creem SDK（可选）

如果 Creem 提供了官方 SDK：

```bash
npm install @creem/node @creem/react
```

## 📁 项目结构

```
src/
├── lib/payments/
│   ├── config.ts           # 支付配置和套餐定义
│   └── creem-client.ts     # 客户端支付工具
├── app/api/payments/
│   ├── create-session/     # 创建支付会话 API
│   ├── status/[sessionId]/ # 查询支付状态 API
│   └── webhook/           # Webhook 处理 API
├── app/pricing/           # 定价页面（已集成支付）
└── app/payment/success/   # 支付成功页面
```

## ⚙️ 支付套餐配置

在 `src/lib/payments/config.ts` 中定义了以下套餐：

- **免费**: 10积分/天，基础功能
- **高级版**: ¥29/月（按年）或 ¥39/月（按月），2000积分/月
- **终极版**: ¥59/月（按年）或 ¥79/月（按月），5000积分/月

## 🔧 主要功能

### 1. 定价页面 (`/pricing`)

- 动态价格切换（按月/按年）
- 实时支付按钮状态
- 错误处理和用户反馈
- 响应式设计

### 2. 支付流程

1. 用户选择套餐并点击"升级"
2. 系统创建支付会话
3. 跳转到 Creem 支付页面
4. 支付完成后跳转到成功页面

### 3. Webhook 处理

处理以下事件：
- `checkout.session.completed` - 支付成功
- `invoice.payment_succeeded` - 续费成功
- `invoice.payment_failed` - 支付失败
- `customer.subscription.deleted` - 订阅取消

## 🔗 API 端点

### 创建支付会话
```
POST /api/payments/create-session
```

请求体：
```json
{
  "planId": "premium_monthly",
  "successUrl": "http://localhost:3000/payment/success",
  "cancelUrl": "http://localhost:3000/pricing",
  "customerEmail": "user@example.com",
  "metadata": {
    "plan_name": "高级版 - 按月"
  }
}
```

### 查询支付状态
```
GET /api/payments/status/{sessionId}
```

### Webhook 端点
```
POST /api/payments/webhook
```

## 🧪 测试

### 测试模式

使用测试 API 密钥进行测试：

```env
NEXT_PUBLIC_CREEM_PUBLISHABLE_KEY=pk_test_...
CREEM_SECRET_KEY=sk_test_...
```

### 测试支付

1. 启动开发服务器：`npm run dev`
2. 访问 `http://localhost:3000/pricing`
3. 选择套餐并点击支付按钮
4. 使用 Creem 提供的测试卡号进行支付

## 🚀 部署

### 生产环境配置

1. 将测试密钥替换为生产密钥
2. 配置 Webhook URL：
   ```
   https://yourdomain.com/api/payments/webhook
   ```
3. 确保 HTTPS 已启用

### 环境变量

生产环境需要设置：
```env
NODE_ENV=production
NEXT_PUBLIC_CREEM_PUBLISHABLE_KEY=pk_live_...
CREEM_SECRET_KEY=sk_live_...
CREEM_WEBHOOK_SECRET=whsec_...
```

## 🛡️ 安全注意事项

1. **密钥安全**：
   - 永远不要在客户端代码中暴露私钥
   - 使用环境变量存储敏感信息

2. **Webhook 验证**：
   - 始终验证 Webhook 签名
   - 检查事件类型和数据完整性

3. **错误处理**：
   - 不要向客户端暴露详细的错误信息
   - 记录错误以便调试

## 🔧 自定义

### 添加新套餐

在 `src/lib/payments/config.ts` 中添加：

```typescript
export const PRICE_PLANS = {
  // 现有套餐...
  new_plan: {
    id: 'new_plan',
    name: '新套餐',
    amount: 9900, // ¥99.00
    currency: 'cny',
    interval: 'month',
    features: [
      '功能1',
      '功能2',
    ],
  },
};
```

### 自定义样式

修改 `src/app/pricing/page.tsx` 中的 Tailwind CSS 类来自定义外观。

## 🐛 故障排除

### 常见问题

1. **支付按钮无响应**
   - 检查 API 密钥是否正确配置
   - 确认网络连接正常

2. **支付失败**
   - 检查 Creem 控制台中的错误日志
   - 验证 Webhook 端点是否可访问

3. **状态查询失败**
   - 确认 session_id 参数正确
   - 检查 API 端点是否正常工作

### 调试模式

启用详细日志：
```typescript
// 在开发环境中
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data);
}
```

## 📞 支持

如果遇到问题：

1. 查看 [Creem 官方文档](https://docs.creem.io)
2. 联系 Creem 技术支持
3. 检查项目的 GitHub Issues

---

**注意**: 本实现使用模拟 API 进行演示。在生产环境中，请根据 Creem 的官方文档替换相应的 API 调用。