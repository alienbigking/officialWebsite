import { useEffect, useState } from 'react'
import type { WebsiteContent } from '@/utils/websiteApi'
import { portfoliosService } from '../services'

// 读取指定语言下已发布的展示内容，供页面按业务分类筛选。
export const useWebsiteShowcase = (lang: string) => {
  const [result, setResult] = useState<{
    lang: string
    list?: WebsiteContent[]
  }>()

  useEffect(() => {
    let active = true

    portfoliosService
      .getPublished(lang)
      .then((list) => {
        if (active) setResult({ lang, list })
      })
      .catch(() => {
        if (active) setResult({ lang })
      })

    return () => {
      active = false
    }
  }, [lang])

  const current = result?.lang === lang ? result : undefined

  return {
    list: current?.list,
    loading: !current,
    failed: Boolean(current && !current.list)
  }
}
