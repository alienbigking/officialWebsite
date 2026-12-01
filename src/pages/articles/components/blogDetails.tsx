import { Link, useIntl, useParams } from '@umijs/max'
import { websiteImageUrl, websiteLanguage } from '@/utils/websiteApi'
import { useWebsiteArticle } from '../stores/use-website-article'
import styles from './blogDetails.less'

interface ReadingSection {
  heading?: string
  paragraphs: string[]
}

// 将正文中的二级标题和空行转成阅读章节，普通文本仍可直接展示。
const getReadingSections = (body: string): ReadingSection[] => {
  const sections: ReadingSection[] = []
  let current: ReadingSection = { paragraphs: [] }

  for (const block of body
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)) {
    const heading = /^##[ \t]+([^\n]+)(?:\n([\s\S]+))?$/.exec(block)

    if (heading) {
      if (current.heading || current.paragraphs.length) sections.push(current)
      current = {
        heading: heading[1],
        paragraphs: heading[2] ? [heading[2]] : []
      }
    } else {
      current.paragraphs.push(block)
    }
  }

  if (current.heading || current.paragraphs.length) sections.push(current)

  return sections
}

const BlogDetails = () => {
  const { id } = useParams()
  const intl = useIntl()
  const { article, loading, missing } = useWebsiteArticle(
    id,
    websiteLanguage(intl.locale)
  )
  const sections = getReadingSections(article?.body ?? '')
  const outline = sections.flatMap((section, index) =>
    section.heading
      ? [{ title: section.heading, id: `article-section-${index + 1}` }]
      : []
  )

  return (
    <main className={styles.blogDetails}>
      <div className={styles.container}>
        <Link className={styles.backLink} to="/articles">
          <span aria-hidden="true">← </span>
          {intl.formatMessage({ id: 'blog.backToArticles' })}
        </Link>

        {article ? (
          <article>
            <header className={styles.articleHeader}>
              {article.category && (
                <p className={styles.category}>{article.category}</p>
              )}
              <h1>{article.title}</h1>
              {article.summary && (
                <p className={styles.summary}>{article.summary}</p>
              )}
            </header>

            {article.image && (
              <img
                className={styles.cover}
                src={websiteImageUrl(article.image)}
                alt=""
              />
            )}

            <div className={styles.articleContent}>
              {outline.length > 0 && (
                <nav
                  className={styles.outline}
                  aria-label={intl.formatMessage({ id: 'blog.articleOutline' })}
                >
                  <h2>{intl.formatMessage({ id: 'blog.articleOutline' })}</h2>
                  <ul>
                    {outline.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.title}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {sections.map((section, index) => (
                <div className={styles.readingSection} key={index}>
                  {section.heading && (
                    <h2 id={`article-section-${index + 1}`}>
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              ))}

              {sections.length === 0 && (
                <p>{intl.formatMessage({ id: 'blog.articleBodyEmpty' })}</p>
              )}
            </div>
          </article>
        ) : (
          <p role="status">
            {intl.formatMessage({
              id: loading
                ? 'common.contentLoading'
                : missing
                ? 'common.contentEmpty'
                : 'common.contentFailed'
            })}
          </p>
        )}
      </div>
    </main>
  )
}

export default BlogDetails
