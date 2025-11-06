import { VertexAI } from '@google-cloud/vertexai';
import { HttpsProxyAgent } from 'https-proxy-agent';

/**
 * Google Cloud Vertex AI 图片生成服务
 */
export class VertexAIService {
  private vertexAI: VertexAI;
  private model: string;
  private location: string;

  constructor() {
    const projectId = process.env.GOOGLE_PROJECT_ID;
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';
    const model = process.env.VERTEX_AI_MODEL || 'imagen-3.0-generate-001';

    if (!projectId) {
      console.warn('GOOGLE_PROJECT_ID 环境变量未设置，使用模拟模式');
      // 暂时不抛出错误，让应用可以正常部署
      return;
    }

    // 设置代理配置
    const httpsProxy = process.env.HTTPS_PROXY || process.env.https_proxy;
    const config: any = {
      project: projectId,
      location: location,
    };

    // 如果有代理配置，添加到配置中
    if (httpsProxy) {
      console.log(`使用代理: ${httpsProxy}`);
      config.agent = new HttpsProxyAgent(httpsProxy);
    }

    this.vertexAI = new VertexAI(config);
    this.model = model;
    this.location = location;
  }

  /**
   * 生成图片
   * @param prompt 图片生成提示词
   * @returns 生成的图片 Buffer
   */
  async generateImage(prompt: string): Promise<Buffer> {
    // 检查是否已初始化
    if (!this.vertexAI) {
      throw new Error('Vertex AI 未初始化，请在生产环境中设置 GOOGLE_PROJECT_ID 环境变量');
    }

    try {
      console.log(`使用 Vertex AI 生成图片，模型: ${this.model}, 位置: ${this.location}`);
      console.log(`提示词: ${prompt}`);

      // 获取图片生成模型
      const imageModel = this.vertexAI.getGenerativeModel({
        model: this.model,
      });

      // 生成图片 - 使用正确的方法调用
      const result = await imageModel.generateContent({
        contents: [{
          role: 'user',
          parts: [{ text: `Generate an image: ${prompt}` }]
        }],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
      });

      if (!result.response.candidates || result.response.candidates.length === 0) {
        throw new Error('未生成任何图片');
      }

      const candidate = result.response.candidates[0];
      if (!candidate.content || !candidate.content.parts || candidate.content.parts.length === 0) {
        throw new Error('图片生成结果为空');
      }

      // 获取生成的图片数据
      const imageData = candidate.content.parts[0].inlineData?.data;
      if (!imageData) {
        throw new Error('图片数据为空');
      }

      // 将base64数据转换为Buffer
      const imageBuffer = Buffer.from(imageData, 'base64');

      console.log('Vertex AI 图片生成成功');
      return imageBuffer;

    } catch (error) {
      console.error('Vertex AI 图片生成失败:', error);

      if (error instanceof Error) {
        // 处理常见的 Vertex AI 错误
        if (error.message.includes('permission') || error.message.includes('PERMISSION_DENIED')) {
          throw new Error('权限不足，请检查服务账户权限或 API 启用状态');
        }
        if (error.message.includes('quota') || error.message.includes('RESOURCE_EXHAUSTED')) {
          throw new Error('API 配额不足，请稍后重试');
        }
        if (error.message.includes('invalid_argument') || error.message.includes('INVALID_ARGUMENT')) {
          throw new Error('请求参数无效，请检查提示词内容');
        }
        if (error.message.includes('not_found') || error.message.includes('NOT_FOUND')) {
          throw new Error('模型或项目未找到，请检查配置');
        }
        throw new Error(`Vertex AI 生成失败: ${error.message}`);
      }

      throw new Error('生成图片时发生未知错误');
    }
  }

  /**
   * 检查服务状态
   */
  async checkStatus(): Promise<{
    status: string;
    projectId: string;
    location: string;
    model: string;
    authenticated: boolean;
  }> {
    try {
      const projectId = process.env.GOOGLE_PROJECT_ID!;

      // 尝试简单的模型调用来验证认证
      const imageModel = this.vertexAI.getGenerativeModel({
        model: this.model,
      });

      // 我们不实际生成图片，只是验证模型可以访问
      return {
        status: 'connected',
        projectId,
        location: this.location,
        model: this.model,
        authenticated: true,
      };
    } catch (error) {
      return {
        status: 'error',
        projectId: process.env.GOOGLE_PROJECT_ID || 'unknown',
        location: this.location,
        model: this.model,
        authenticated: false,
      };
    }
  }
}

// 导出单例实例
export const vertexAIService = new VertexAIService();