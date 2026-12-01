import { useEffect, useState } from 'react'
import { WebsiteRequestError, type WebsiteContent } from '@/utils/websiteApi'
import { blogService } from '../services'

// 按文章 ID 和语言读取已发布的详情，区分缺失和请求失败。
export const useWebsiteArticle = (id: string | undefined, lang: string) => {
  const key = JSON.stringify([id, lang])
  const [result, setResult] = useState<{
    key: string
    article?: WebsiteContent
    missing?: boolean
  }>()

  useEffect(() => {
    if (!id) return

    let active = true

    blogService
      .getPublishedArticle(id, lang)
      .then((article) => {
        if (active) setResult({ key, article })
      })
      .catch((error) => {
        if (active)
          setResult({
            key,
            missing:
              error instanceof WebsiteRequestError &&
              error.code === 'officialWebsite.notFound'
          })
      })

    return () => {
      active = false
    }
  }, [id, key, lang])

  const current = result?.key === key ? result : undefined

  return {
    article: current?.article,
    loading: Boolean(id && !current),
    missing: !id || current?.missing
  }
}
