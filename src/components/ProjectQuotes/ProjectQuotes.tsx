import { Link, useIntl } from '@umijs/max'
import { Col, Row } from 'antd'

const projectTypes = ['software', 'robotics'] as const

// 首页与科普页共用两类项目的报价说明和咨询入口。
const ProjectQuotes = ({ styles }: { styles: Record<string, string> }) => {
  const intl = useIntl()

  return (
    <section className={styles.pricingSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitleCenter}>
          {intl.formatMessage({ id: 'quotes.title' })}
        </h2>

        <Row gutter={[24, 24]} justify="center">
          {projectTypes.map((type) => (
            <Col key={type} xs={24} md={12} lg={10}>
              <div className={styles.pricingCard}>
                <div className={styles.pricingHeader}>
                  <span>
                    {intl.formatMessage({ id: `quotes.${type}.title` })}
                  </span>
                  <h3>{intl.formatMessage({ id: `quotes.${type}.price` })}</h3>
                </div>

                <div className={styles.pricingBody}>
                  <ul>
                    {['scope', 'factors', 'delivery'].map((item) => (
                      <li key={item}>
                        {intl.formatMessage({ id: `quotes.${type}.${item}` })}
                      </li>
                    ))}
                  </ul>

                  <Link
                    className={styles.btnOutline}
                    to={`/contact?quote=${type}#contact-form`}
                  >
                    {intl.formatMessage({ id: `quotes.${type}.cta` })}
                  </Link>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  )
}

export default ProjectQuotes
