import { env } from '@/config/env'
import http from './http'

export interface WebsiteContent {
  id: string
  title: string
  summary: string
  body?: string
  category: string
  image: string
  createDate: number
}

export interface WebsitePage<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

interface WebsiteResponse<T> {
  status: number
  code: string
  message: string
  data: T
}

export class WebsiteRequestError extends Error {
  constructor(public code: string, message: string) {
    super(message)
  }
}

// 调用官网公共接口并解包响应，接口业务失败时抛出错误。
export const websiteApi = async <T>(
  path: string,
  options: Record<string, unknown> = {}
): Promise<T> => {
  const url = new URL('api/officialWebsite/' + path, env.HOST_API_URL).href
  const response = (await http(url, {
    timeout: 6000,
    ...options,
    getResponse: false,
    headers: { isDisabledToken: true }
  })) as unknown as WebsiteResponse<T>

  if (response.status !== 0)
    throw new WebsiteRequestError(response.code, response.message)

  return response.data
}

export const websiteLanguage = (locale: string) =>
  locale.startsWith('zh') ? 'zh' : 'en'

// 后端上传路径以 API 站点为基准，官网静态资源继续以官网为基准。
export const websiteImageUrl = (image: string) =>
  image.startsWith('/uploads/') ? new URL(image, env.HOST_API_URL).href : image
