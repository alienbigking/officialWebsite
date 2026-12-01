import { http } from '@/utils'
import { env } from '@/config/env'
import {
  websiteApi,
  type WebsiteContent,
  type WebsitePage
} from '@/utils/websiteApi'
import {
  IPortfolioListParams,
  IPortfolioDetailParams
} from '../types/portfolios'

/**
 * Portfolios 服务接口
 */
export default {
  async getPublished(lang: string) {
    const pageSize = 100
    const fetchPage = (page: number) =>
      websiteApi<WebsitePage<WebsiteContent>>('content', {
        params: { page, pageSize, lang, type: 'showcase' }
      })

    const first = await fetchPage(1)
    const remaining = Math.max(0, Math.ceil(first.total / pageSize) - 1)
    const pages = await Promise.all(
      Array.from({ length: remaining }, (_, index) => fetchPage(index + 2))
    )

    return [...first.list, ...pages.flatMap((page) => page.list)]
  },

  /**
   * 获取作品列表
   */
  getList(params?: IPortfolioListParams) {
    return http(`${env.HOST_API_URL}api/portfolios/list`, {
      params
    })
  },

  /**
   * 获取作品详情
   */
  getDetail(params: IPortfolioDetailParams) {
    return http(`${env.HOST_API_URL}api/portfolios/${params.id}`)
  },

  /**
   * 按分类获取作品
   */
  getByCategory(category: string) {
    return http(`${env.HOST_API_URL}api/portfolios/category/${category}`)
  }
}
