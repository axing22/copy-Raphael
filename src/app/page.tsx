'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2, ChevronRight, Star, Users, Zap, Shield, Palette, Camera } from 'lucide-react';
import SimpleLanguageSwitcher from '@/components/SimpleLanguageSwitcher';
import { useTranslation } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useTranslation();
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 纵横比选项
  const [aspectRatio, setAspectRatio] = useState('1:1');

  // 风格选项
  const [style, setStyle] = useState('无风格');
  const [color, setColor] = useState('无色彩');
  const [lighting, setLighting] = useState('无光照');
  const [composition, setComposition] = useState('无构图');

  // 高级功能标签页
  const [activeTab, setActiveTab] = useState('speed');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      console.log('开始生成图片，提示词:', prompt);

      // 调用我们的 Vertex AI API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      // 将返回的图片数据显示出来
      const imageBlob = await response.blob();
      const url = URL.createObjectURL(imageBlob);
      setImageUrl(url);

      console.log('图片生成成功!');
    } catch (err) {
      console.error('生成失败:', err);
      setError(err instanceof Error ? err.message : '生成失败，请调整提示词后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `raphael-ai-generated-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // 示例图片
  const exampleImages = [
    { id: 1, url: 'https://images.pexels.com/photos/16194726/pexels-photo-16194726/free-photo-of-an-abstract-image-of-a-colorful-galaxy.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 2, url: 'https://images.pexels.com/photos/15977796/pexels-photo-15977796/free-photo-of-a-man-in-a-spacesuit-standing-in-a-desert.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 3, url: 'https://images.pexels.com/photos/18040360/pexels-photo-18040360/free-photo-of-an-image-of-a-robot-with-a-flower-in-its-hand.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 4, url: 'https://images.pexels.com/photos/16382808/pexels-photo-16382808/free-photo-of-a-colorful-abstract-design-with-a-circle-in-the-middle.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 5, url: 'https://images.pexels.com/photos/1108571/pexels-photo-1108571.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 6, url: 'https://images.pexels.com/photos/1474131/pexels-photo-1474131.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 7, url: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 8, url: 'https://images.pexels.com/photos/235621/pexels-photo-235621.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 9, url: 'https://images.pexels.com/photos/358529/pexels-photo-358529.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 10, url: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 11, url: 'https://images.pexels.com/photos/912110/pexels-photo-912110.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 12, url: 'https://images.pexels.com/photos/156934/pexels-photo-156934.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 13, url: 'https://images.pexels.com/photos/1478559/pexels-photo-1478559.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 14, url: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
    { id: 15, url: 'https://images.pexels.com/photos/1478566/pexels-photo-1478566.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2' },
  ];

  // 用户评价
  const testimonials = [
    {
      name: 'Sophie Miller',
      role: '自由职业设计师',
      content: 'Raphael AI 的 Flux Dev 模型将我的创意效率提高了 10 倍！图像质量超乎想象，完美满足商业需求。',
      avatar: '👩‍🎨'
    },
    {
      name: 'Michael Chen',
      role: '创意总监',
      content: '借助 Flux Kontext 功能，我可以精确控制每一个细节。Raphael AI 是目前最强大的 AI 图像生成器！',
      avatar: '👨‍💼'
    },
    {
      name: 'Sarah Wang',
      role: '电子商务经理',
      content: '作为一名电子商务经理，Raphael AI 帮助我快速生成产品展示图像。Flux Dev 的效果比其他 AI 工具好得多！',
      avatar: '👩‍💻'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* 顶部导航栏 */}
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="text-xl font-semibold">Raphael AI</span>
              </div>
            </div>

            {/* 导航菜单 */}
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">{t('features')}</a>
              <a href="/pricing" className="text-gray-300 hover:text-white transition-colors">{t('pricing')}</a>
              <a href="#partners" className="text-gray-300 hover:text-white transition-colors">{t('partners')}</a>
            </nav>

            {/* 语言选择和登录 */}
            <div className="flex items-center space-x-4">
              <SimpleLanguageSwitcher />
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                {t('login')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero 区域 */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('title')}
            </span>
          </h1>
          <p className="text-2xl text-gray-300 mb-8">{t('subtitle')}</p>

          {/* 特色标签 */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm">
            <div className="flex items-center space-x-2">
              <span>✨</span>
              <span className="text-gray-400">100% 免费</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🚀</span>
              <span className="text-gray-400">由 Flux.1 Dev 提供支持</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🔒</span>
              <span className="text-gray-400">无需登录</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>♾️</span>
              <span className="text-gray-400">无限生成</span>
            </div>
          </div>
        </div>
      </section>

      {/* 主要生成区域 */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">{t('generatorTitle')}</h2>
            <p className="text-gray-400 text-center mb-8">{t('generatorSubtitle')}</p>

            {/* 输入提示 */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">描述提示</span>
              <div className="flex items-center space-x-2">
                <span>🇬🇧</span>
                <span className="text-gray-400 text-xs">为获得最佳效果，请使用英文输入提示</span>
              </div>
            </div>

            {/* 大文本输入框 */}
            <textarea
              placeholder={t('promptHint')}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
              className="w-full h-32 px-4 py-3 bg-white text-black rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 placeholder-gray-400 mb-4"
            />

            {/* 选项按钮 */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Button
                variant={aspectRatio === '1:1' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setAspectRatio('1:1')}
                className={`${aspectRatio === '1:1' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'} px-3 py-1 h-8 text-xs`}
              >
                方形纵横比
              </Button>
              <Button
                variant={style === '无风格' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStyle(style === '无风格' ? '自定义' : '无风格')}
                className={`${style === '无风格' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'} px-3 py-1 h-8 text-xs`}
              >
                无风格
              </Button>
              <Button
                variant={color === '无色彩' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setColor(color === '无色彩' ? '自定义' : '无色彩')}
                className={`${color === '无色彩' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'} px-3 py-1 h-8 text-xs`}
              >
                无色彩
              </Button>
              <Button
                variant={lighting === '无光照' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLighting(lighting === '无光照' ? '自定义' : '无光照')}
                className={`${lighting === '无光照' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'} px-3 py-1 h-8 text-xs`}
              >
                无光照
              </Button>
              <Button
                variant={composition === '无构图' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setComposition(composition === '无构图' ? '自定义' : '无构图')}
                className={`${composition === '无构图' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 border-gray-700'} px-3 py-1 h-8 text-xs`}
              >
                无构图
              </Button>
            </div>

            {/* 底部操作按钮 */}
            <div className="flex justify-between items-center">
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPrompt('');
                    setAspectRatio('1:1');
                    setStyle('无风格');
                    setColor('无色彩');
                    setLighting('无光照');
                    setComposition('无构图');
                  }}
                  className="bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700 px-4 py-2 h-9 text-sm"
                >
                  清除
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const randomPrompts = [
                      "a beautiful sunset over mountains",
                      "a cute cat wearing a hat",
                      "abstract geometric patterns",
                      "futuristic city skyline",
                      "enchanted forest with glowing mushrooms"
                    ];
                    setPrompt(randomPrompts[Math.floor(Math.random() * randomPrompts.length)]);
                  }}
                  className="bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700 px-4 py-2 h-9 text-sm"
                >
                  随机
                </Button>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isLoading || !prompt.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 h-9 text-sm disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t('generating')}
                  </>
                ) : (
                  t('generate')
                )}
              </Button>
            </div>

            {/* 结果展示 */}
            {(isLoading || imageUrl || error) && (
              <div className="mt-8">
                {isLoading && (
                  <div className="flex flex-col items-center justify-center py-16 space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
                    <p className="text-gray-400">正在生成图像，请稍候...</p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-900/20 border border-red-800 rounded-lg p-6 text-center">
                    <p className="text-red-400">{error}</p>
                    <Button
                      onClick={handleGenerate}
                      variant="outline"
                      className="mt-4 border-red-800 text-red-400 hover:bg-red-900/20"
                    >
                      重新生成
                    </Button>
                  </div>
                )}

                {imageUrl && !isLoading && (
                  <div className="space-y-4">
                    <div className="relative group">
                      <img
                        src={imageUrl}
                        alt="AI generated image"
                        className="w-full rounded-lg shadow-lg"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
                        <p className="text-white">AI 生成图像</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        onClick={handleDownload}
                        className="flex-1 bg-gray-800 hover:bg-gray-700 text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        下载图像
                      </Button>
                      <Button
                        onClick={handleGenerate}
                        variant="outline"
                        className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                      >
                        重新生成
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 获取灵感区域 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">获取灵感</h2>
            <p className="text-gray-400">从 Raphael 的创作中获取灵感</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {exampleImages.map((image) => (
              <div key={image.id} className="relative group cursor-pointer overflow-hidden rounded-lg">
                <img
                  src={image.url}
                  alt={`Example ${image.id}`}
                  className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm">Example {image.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 主要功能介绍 */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Raphael 的主要功能</h2>
            <p className="text-gray-400">体验下一代 AI 图像生成——强大、免费且注重隐私。</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">零成本创作</h3>
              <p className="text-gray-400">世界上第一个完全免费的 AI 图像生成器，没有使用限制或注册要求。</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">顶级品质</h3>
              <p className="text-gray-400">由 FLUX.1-Dev 模型驱动，提供具有卓越细节和艺术风格控制的照片写实图像。</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">增强的隐私保护</h3>
              <p className="text-gray-400">零数据保留政策——您的提示和生成的图像永远不会存储在我们的服务器上。</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">高级文本理解</h3>
              <p className="text-gray-400">卓越的文本到图像功能，可准确解读复杂提示和文本叠加功能。</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">多风格支持</h3>
              <p className="text-gray-400">创建各种艺术风格的图像，从照片写实到动漫，从油画到数字艺术。</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">闪电般的快速生成</h3>
              <p className="text-gray-400">优化的推理管道，确保快速生成图像而不会影响质量。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 高级功能介绍 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Raphael AI 的高级功能</h2>
            <p className="text-gray-400">体验 Flux Dev 和 Flux Kontext 技术的强大功能</p>
          </div>

          {/* 标签页 */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg bg-gray-800 p-1">
              {['speed', 'control', 'variety'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab === 'speed' && '闪电般的快速生成'}
                  {tab === 'control' && '精确的创意控制'}
                  {tab === 'variety' && '多功能风格引擎'}
                </button>
              ))}
            </div>
          </div>

          {/* 标签页内容 */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Flux Dev 动力</h3>
              <h4 className="text-xl font-semibold mb-4">闪电般的快速生成</h4>
              <p className="text-gray-300 mb-6">
                Raphael AI 利用最先进的 Flux Dev 模型，以空前的速度创建专业级图像。非常适合快速原型设计和创意工作流程。通过我们的 AI 图像生成器在几秒钟内生成令人惊叹的视觉效果，在大幅缩短制作时间的同时保持卓越的质量。
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Try Flux Dev
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1108571/pexels-photo-1108571.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2"
                alt="AI generated art showcase with Flux Dev"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 用户评价 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">数百万用户信赖</h2>
            <p className="text-gray-400">加入世界上最大的免费 AI 图像生成器社区</p>
          </div>

          {/* 统计数据 */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-400 mb-2">300万+</p>
              <p className="text-gray-400">活跃用户</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-400 mb-2">1,530</p>
              <p className="text-gray-400">每分钟生成的图像数</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-400 mb-2">"4.9"</p>
              <p className="text-gray-400">平均图像质量得分</p>
            </div>
          </div>

          {/* 用户评价 */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 常见问题 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">常见问题解答</h2>
            <p className="text-gray-400">还有其他问题？请通过 support@raphael.app 联系我们</p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "什么是 Raphael AI？它是如何工作的？",
                answer: "Raphael AI 是世界上第一个完全免费的 AI 图像生成器，由 FLUX.1-Dev 模型驱动。它允许您从文本描述创建高质量图像，没有任何注册或使用限制。"
              },
              {
                question: "Raphael AI 真的免费使用吗？",
                answer: "是的，Raphael AI 完全免费使用！我们致力于成为世界上最大、最强大的免费 AI 图像生成器。没有隐藏费用，无需信用卡，也没有使用限制。"
              },
              {
                question: "是什么让 Raphael AI 与其他 AI 图像生成器不同？",
                answer: "Raphael AI 是唯一提供对强大的 FLUX.1-Dev 模型无限制免费访问的平台。我们提供卓越的图像质量、快速的生成速度和完整的隐私保护，所有这些都无需任何费用或注册要求。"
              },
              {
                question: "我需要创建账户才能使用 Raphael AI 吗？",
                answer: "不，您无需创建账户或注册。只需访问 raphael.app 即可立即开始生成图像。我们相信让 AI 触手可及，没有障碍。"
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 底部导航 */}
      <footer className="border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="text-xl font-semibold">Raphael AI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Raphael AI：由 FLUX.1-Dev 驱动的免费、无限制的 AI 图像生成器。无需注册，无限制。
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">关于</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-white">功能</a></li>
                <li><a href="/pricing" className="hover:text-white">定价</a></li>
                <li><a href="#partners" className="hover:text-white">合作伙伴</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">工具</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">AI 照片编辑器</a></li>
                <li><a href="#" className="hover:text-white">扩展图像</a></li>
                <li><a href="#" className="hover:text-white">移除背景</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">法律</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">隐私政策</a></li>
                <li><a href="#" className="hover:text-white">服务条款</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 • Raphael AI 版权所有。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}