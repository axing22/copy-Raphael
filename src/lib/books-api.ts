// Google Books API 服务
export interface Book {
  id: string;
  title: string;
  authors: string[];
  description: string;
  imageLinks?: {
    smallThumbnail: string;
    thumbnail: string;
  };
  publishedDate: string;
  categories: string[];
}

export interface BooksApiResponse {
  items: Book[];
  totalItems: number;
}

const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1/volumes';

export async function searchBooks(
  query: string,
  apiKey?: string,
  maxResults: number = 10
): Promise<BooksApiResponse> {
  try {
    const params = new URLSearchParams({
      q: query,
      maxResults: maxResults.toString(),
      printType: 'books',
      orderBy: 'relevance',
      langRestrict: 'en', // 限制为英文书籍
    });

    // 如果提供了有效的 API 密钥，添加到参数中
    // 暂时注释掉，使用免费的公开 API
    // if (apiKey && apiKey !== process.env.NEXT_PUBLIC_GOOGLE_BOOKS_API_KEY) {
    //   params.append('key', apiKey);
    // }

    const url = `${GOOGLE_BOOKS_API_BASE}?${params}`;
    console.log('正在请求 Google Books API:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // 转换数据格式
    const books: Book[] = (data.items || []).map((item: any) => ({
      id: item.id,
      title: item.volumeInfo.title || '未知标题',
      authors: item.volumeInfo.authors || ['未知作者'],
      description: item.volumeInfo.description || '暂无描述',
      imageLinks: item.volumeInfo.imageLinks,
      publishedDate: item.volumeInfo.publishedDate || '未知',
      categories: item.volumeInfo.categories || [],
    }));

    return {
      items: books,
      totalItems: data.totalItems || 0,
    };
  } catch (error) {
    console.error('搜索书籍时出错:', error);
    throw error;
  }
}

// 获取随机一本书的封面图片
export async function getRandomBookCover(
  query: string,
  apiKey?: string
): Promise<{ url: string; title: string; authors: string[] } | null> {
  try {
    const result = await searchBooks(query, apiKey, 20);

    if (result.items.length === 0) {
      throw new Error('未找到相关书籍');
    }

    // 过滤掉没有封面的书籍
    const booksWithCovers = result.items.filter(book =>
      book.imageLinks && book.imageLinks.thumbnail
    );

    if (booksWithCovers.length === 0) {
      throw new Error('未找到有封面的书籍');
    }

    // 随机选择一本书
    const randomBook = booksWithCovers[Math.floor(Math.random() * booksWithCovers.length)];

    return {
      url: randomBook.imageLinks!.thumbnail,
      title: randomBook.title,
      authors: randomBook.authors,
    };
  } catch (error) {
    console.error('获取书籍封面时出错:', error);
    throw error;
  }
}