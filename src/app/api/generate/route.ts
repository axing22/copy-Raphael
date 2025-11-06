// 📍 文件路径: app/api/generate/route.ts (终极修复版)

import { PredictionServiceClient } from '@google-cloud/aiplatform';
// 删除了 toValue 的导入，我们不再需要它了
import { NextResponse } from 'next/server';

// 解析凭证的函数保持不变，它是正确的
const getCredentials = () => {
  const credentialsJsonString = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;
  if (!credentialsJsonString) {
    throw new Error('GOOGLE_APPLICATION_CREDENTIALS_JSON 环境变量未设置！');
  }
  try {
    const credentials = JSON.parse(credentialsJsonString);
    return {
      client_email: credentials.client_email,
      private_key: credentials.private_key,
    };
  } catch (e) {
    throw new Error('无法解析 GOOGLE_APPLICATION_CREDENTIALS_JSON。');
  }
};

export async function POST(request: Request) {
  try {
    const projectId = process.env.GOOGLE_PROJECT_ID;
    if (!projectId) {
      throw new Error('GOOGLE_PROJECT_ID 环境变量未设置！');
    }

    const location = 'us-central1';
    const endpoint = `projects/${projectId}/locations/${location}/publishers/google/models/imagegeneration@006`;

    const clientOptions = {
      apiEndpoint: `${location}-aiplatform.googleapis.com`,
      credentials: getCredentials(),
    };
    const predictionServiceClient = new PredictionServiceClient(clientOptions);

    const { prompt } = await request.json();
    if (!prompt) {
      return NextResponse.json({ message: 'Prompt is required.' }, { status: 400 });
    }
    
    // --- ‼️ 核心改动在这里 ‼️ ---
    // 我们直接使用原生的 JavaScript 对象，不再用 toValue 进行包装
    const instance = { prompt };
    const parameters = { sampleCount: 1 };
    
    const apiRequest = {
      endpoint,
      instances: [instance], // 直接传递对象
      parameters,           // 直接传递对象
    };

    const [response] = await predictionServiceClient.predict(apiRequest);
    const imageBase64 = response.predictions?.[0]?.structValue?.fields?.bytesBase64Encoded?.stringValue;

    if (!imageBase64) {
      throw new Error('API 返回结果中没有找到图片数据。');
    }

    const imageBuffer = Buffer.from(imageBase64, 'base64');
    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
      },
    });

  } catch (error: any) {
    console.error('Vertex AI Error:', error);
    return NextResponse.json(
      { message: `Vertex AI 生成失败: ${error.message}` },
      { status: 500 }
    );
  }
}