import { useEffect, useState } from 'react'
import type { WebsiteContent, WebsitePage } from '@/utils/websiteApi'
import { blogService } from '../services'

// 读取当前筛选和页码的文章，以及侧栏的分类与近期文章。
export const useWebsiteArticles = (
  page: number,
  pageSize: number,
  keyword: string,
  category: string,
  lang: string
) => {
  const key = JSON.stringify([page, pageSize, keyword, category, lang])
  const [result, setResult] = useState<{
    key: string
    data?: WebsitePage<WebsiteContent>
  }>()
  const [overview, setOverview] = useState<{
    lang: string
    categories: Array<{ name: string; count: number }>
    recent: WebsiteContent[]
  }>()

  useEffect(() => {
    let active = true

    blogService
      .getPublished({ page, pageSize, keyword, category, lang })
      .then((data) => {
        if (active) setResult({ key, data })
      })
      .catch(() => {
        if (active) setResult({ key })
      })

    return () => {
      active = false
    }
  }, [key, page, pageSize, keyword, category, lang])

  useEffect(() => {
    let active = true

    blogService
      .getPublishedOverview(lang)
      .then((data) => {
        if (active) setOverview({ lang, ...data })
      })
      .catch(() => {
        if (active) setOverview(undefined)
      })

    return () => {
      active = false
    }
  }, [lang])

  const current = result?.key === key ? result : undefined

  return {
    data: current?.data,
    overview: overview?.lang === lang ? overview : undefined,
    loading: !current,
    failed: Boolean(current && !current.data)
  }
}
