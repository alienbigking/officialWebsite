import React, { useState } from 'react'
import { Row, Col } from 'antd'
import { useIntl } from '@umijs/max'
import ShowcaseImageCarousel from '@/components/ShowcaseImageCarousel'
import { websiteImageUrl, websiteLanguage } from '@/utils/websiteApi'
import { useWebsiteShowcase } from '../stores/use-website-showcase'
import styles from './portfolios.less'

const Portfolios: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const intl = useIntl()
  const { list, loading, failed } = useWebsiteShowcase(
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

  // 作品分类
  const categories = [
    { id: 'all', label: intl.formatMessage({ id: 'portfolios.all' }) },
    { id: 'nature', label: intl.formatMessage({ id: 'portfolios.nature' }) },
    {
      id: 'portrait',
      label: intl.formatMessage({ id: 'portfolios.portrait' })
    },
    { id: 'wedding', label: intl.formatMessage({ id: 'portfolios.wedding' }) },
    { id: 'event', label: intl.formatMessage({ id: 'portfolios.event' }) }
  ]

  // Instagram 图片
  const instagramImages = [
    roboticsImages.instagram1,
    roboticsImages.instagram2,
    roboticsImages.instagram3,
    roboticsImages.instagram4,
    roboticsImages.instagram5,
    roboticsImages.instagram6
  ]

  // 过滤作品
  const publishedItems =
    list?.map((item) => ({
      ...item,
      subtitle:
        categories.find((category) => category.id === item.category)?.label ??
        item.category
    })) ?? []
  const filteredPortfolios =
    activeFilter === 'all'
      ? publishedItems
      : publishedItems.filter((item) => item.category === activeFilter)

  return (
    <main className={styles.portfolios}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>
            {intl.formatMessage({ id: 'portfolios.explore' })}
          </p>
          <h1 className={styles.heroTitle}>
            {intl.formatMessage({ id: 'portfolios.title' })}
          </h1>
        </div>
      </div>

      {/* Portfolio Section */}
      <section className={styles.portfolioSection}>
        <div className={styles.container}>
          {/* Filter Buttons */}
          <div className={styles.filterButtons}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeFilter === cat.id}
                className={`${styles.filterBtn} ${
                  activeFilter === cat.id ? styles.filterBtnActive : ''
                }`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          {(loading || failed || !filteredPortfolios.length) && (
            <p role="status">
              {intl.formatMessage({
                id: loading
                  ? 'common.contentLoading'
                  : failed
                  ? 'common.contentFailed'
                  : 'common.contentEmpty'
              })}
            </p>
          )}
          <Row gutter={0}>
            {filteredPortfolios.map((item) => (
              <Col key={item.id} xs={12} md={8} className={styles.portfolioCol}>
                <div className={styles.portfolioItem}>
                  <div
                    className={styles.portfolioImage}
                    style={
                      item.image
                        ? {
                            backgroundImage: `url(${JSON.stringify(
                              websiteImageUrl(item.image)
                            )})`
                          }
                        : undefined
                    }
                  />
                  <div className={styles.portfolioOverlay}>
                    <div className={styles.portfolioContent}>
                      <p>{item.subtitle}</p>
                      <h3>{item.title}</h3>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Instagram Section */}
      <ShowcaseImageCarousel
        images={instagramImages}
        className={styles.instagramSection}
      />
    </main>
  )
}

export default Portfolios
