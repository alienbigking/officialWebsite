import React, { useRef, useState } from 'react'
import { Row, Col, Input } from 'antd'
import { Link, useIntl } from '@umijs/max'
import { UserOutlined } from '@ant-design/icons'
import NewsletterForm from '@/components/NewsletterForm/NewsletterForm'
import { websiteImageUrl, websiteLanguage } from '@/utils/websiteApi'
import { useWebsiteArticles } from '../stores/use-website-articles'
import styles from './blog.less'

const POSTS_PER_PAGE = 3

const Blog: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const articleListRef = useRef<HTMLDivElement>(null)
  const intl = useIntl()
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const result = useWebsiteArticles(
    currentPage,
    POSTS_PER_PAGE,
    keyword,
    category,
    websiteLanguage(intl.locale)
  )

  const roboticsImages = {
    instagram1: '/assets/img/tech/tech-ai-lab.jpg',
    instagram2: '/assets/img/tech/tech-engineering.jpg',
    instagram3: '/assets/img/tech/tech-motherboard.jpg',
    instagram4: '/assets/img/tech/tech-laptop-code.jpg',
    instagram5: '/assets/img/tech/tech-cloud-infra.jpg',
    instagram6: '/assets/img/tech/tech-automation.jpg'
  }

  const pageCount = Math.ceil((result.data?.total ?? 0) / POSTS_PER_PAGE)

  const visiblePosts =
    result.data?.list.map((post) => {
      const date = new Date(post.createDate)
      return {
        id: post.id,
        title: post.title,
        excerpt: post.summary,
        image: post.image,
        day: new Intl.DateTimeFormat(intl.locale, { day: 'numeric' }).format(
          date
        ),
        month: new Intl.DateTimeFormat(intl.locale, { month: 'short' }).format(
          date
        ),
        categories: post.category
      }
    }) ?? []

  // 切换文章页码后，把阅读位置和键盘焦点移回列表开头。
  const changePage = (page: number) => {
    if (page === currentPage || page < 1 || page > pageCount) return

    setCurrentPage(page)
    articleListRef.current?.focus({ preventScroll: true })
    articleListRef.current?.scrollIntoView({ block: 'start' })
  }

  const instagramFeeds = [
    roboticsImages.instagram1,
    roboticsImages.instagram2,
    roboticsImages.instagram3,
    roboticsImages.instagram4,
    roboticsImages.instagram5,
    roboticsImages.instagram6
  ]

  return (
    <main className={styles.blog}>
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>
            {intl.formatMessage({ id: 'blog.explore' })}
          </p>
          <h1 className={styles.heroTitle}>
            {intl.formatMessage({ id: 'blog.title' })}
          </h1>
        </div>
      </div>

      <section className={styles.blogSection}>
        <div className={styles.container}>
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={16}>
              <div
                className={styles.blogLeft}
                ref={articleListRef}
                tabIndex={-1}
              >
                {!visiblePosts.length && (
                  <p role="status">
                    {intl.formatMessage({
                      id: result.loading
                        ? 'common.contentLoading'
                        : result.failed
                        ? 'common.contentFailed'
                        : 'common.contentEmpty'
                    })}
                  </p>
                )}
                {visiblePosts.map((post) => (
                  <article key={post.id} className={styles.blogItem}>
                    {post.image && (
                      <div className={styles.blogItemImg}>
                        <img
                          src={websiteImageUrl(post.image)}
                          alt={post.title}
                        />
                        <div className={styles.blogItemDate}>
                          <h3>{post.day}</h3>
                          <p>{post.month}</p>
                        </div>
                      </div>
                    )}
                    <div className={styles.blogDetails}>
                      <Link
                        to={`/articles/${post.id}`}
                        className={styles.blogTitleLink}
                      >
                        <h2>{post.title}</h2>
                      </Link>
                      <p>{post.excerpt}</p>
                      <ul className={styles.blogInfoLink}>
                        <li>
                          <UserOutlined /> {post.categories}
                        </li>
                      </ul>
                    </div>
                  </article>
                ))}

                {pageCount > 1 && (
                  <nav
                    className={styles.paginationWrapper}
                    aria-label={intl.formatMessage({ id: 'blog.pagination' })}
                  >
                    <button
                      type="button"
                      className={styles.pageButton}
                      aria-label={intl.formatMessage({
                        id: 'blog.previousPage'
                      })}
                      disabled={currentPage === 1}
                      onClick={() => changePage(currentPage - 1)}
                    >
                      <span>&lsaquo;</span>
                    </button>
                    {Array.from(
                      { length: pageCount },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        type="button"
                        className={styles.pageButton}
                        aria-current={currentPage === page ? 'page' : undefined}
                        onClick={() => changePage(page)}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      type="button"
                      className={styles.pageButton}
                      aria-label={intl.formatMessage({ id: 'blog.nextPage' })}
                      disabled={currentPage === pageCount}
                      onClick={() => changePage(currentPage + 1)}
                    >
                      <span>&rsaquo;</span>
                    </button>
                  </nav>
                )}
              </div>
            </Col>

            <Col xs={24} lg={8}>
              <div className={styles.sidebar}>
                <aside className={styles.sidebarWidget}>
                  <Input.Search
                    placeholder={intl.formatMessage({
                      id: 'blog.searchKeyword'
                    })}
                    className={styles.searchInput}
                    onSearch={(value) => {
                      setKeyword(value.trim())
                      setCurrentPage(1)
                      articleListRef.current?.scrollIntoView({ block: 'start' })
                    }}
                    enterButton={intl.formatMessage({ id: 'blog.search' })}
                    size="large"
                    allowClear
                  />
                </aside>

                <aside className={styles.sidebarWidget}>
                  <h3 className={styles.widgetTitle}>
                    {intl.formatMessage({ id: 'blog.category' })}
                  </h3>
                  <ul className={styles.categoryList}>
                    {result.overview?.categories.map((item) => (
                      <li key={item.name}>
                        <button
                          type="button"
                          aria-pressed={category === item.name}
                          onClick={() => {
                            setCategory((current) =>
                              current === item.name ? '' : item.name
                            )
                            setCurrentPage(1)
                            articleListRef.current?.scrollIntoView({
                              block: 'start'
                            })
                          }}
                        >
                          <span>{item.name}</span>
                          <span>({item.count})</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {!result.overview?.categories.length && (
                    <p>{intl.formatMessage({ id: 'common.contentEmpty' })}</p>
                  )}
                </aside>

                {Boolean(result.overview?.recent.length) && (
                  <aside className={styles.sidebarWidget}>
                    <h3 className={styles.widgetTitle}>
                      {intl.formatMessage({ id: 'blog.recentPost' })}
                    </h3>
                    <div className={styles.recentPosts}>
                      {result.overview?.recent.map((post) => (
                        <div className={styles.recentPostItem} key={post.id}>
                          {post.image && (
                            <img src={websiteImageUrl(post.image)} alt="" />
                          )}
                          <Link to={`/articles/${post.id}`}>{post.title}</Link>
                        </div>
                      ))}
                    </div>
                  </aside>
                )}

                <aside className={styles.sidebarWidget}>
                  <h3 className={styles.widgetTitle}>
                    {intl.formatMessage({ id: 'blog.instagramFeeds' })}
                  </h3>
                  <div className={styles.instagramGrid}>
                    {instagramFeeds.map((img, index) => (
                      <img
                        key={img + index.toString()}
                        src={img}
                        alt="Instagram"
                      />
                    ))}
                  </div>
                </aside>

                <aside className={styles.sidebarWidget}>
                  <h3 className={styles.widgetTitle}>
                    {intl.formatMessage({ id: 'blog.newsletter' })}
                  </h3>
                  <NewsletterForm
                    inputClassName={styles.newsletterInput}
                    buttonClassName={styles.newsletterButton}
                    block
                  />
                </aside>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </main>
  )
}

export default Blog
