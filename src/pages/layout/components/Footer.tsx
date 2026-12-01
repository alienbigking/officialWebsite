import React from 'react'
import { Link, useIntl } from '@umijs/max'
import { Row, Col } from 'antd'
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined
} from '@ant-design/icons'
import CopyContact from '@/components/CopyContact/CopyContact'
import NewsletterForm from '@/components/NewsletterForm/NewsletterForm'
import styles from './Footer.less'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const intl = useIntl()

  const footerLinks = {
    navigation: [
      { label: intl.formatMessage({ id: 'common.home' }), path: '/' },
      { label: intl.formatMessage({ id: 'common.about' }), path: '/about' },
      {
        label: intl.formatMessage({ id: 'common.portfolios' }),
        path: '/showcase'
      },
      { label: intl.formatMessage({ id: 'common.services' }), path: '/learn' },
      { label: intl.formatMessage({ id: 'common.blog' }), path: '/articles' },
      { label: intl.formatMessage({ id: 'common.contact' }), path: '/contact' }
    ],
    contact: [
      { label: intl.formatMessage({ id: 'footer.address' }), type: 'address' },
      { label: intl.formatMessage({ id: 'footer.email' }), type: 'email' },
      { label: intl.formatMessage({ id: 'footer.phone' }), type: 'phone' }
    ]
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.container}>
          <Row gutter={[48, 48]}>
            {/* About Column */}
            <Col xs={24} sm={12} lg={6}>
              <div className={styles.footerWidget}>
                <div className={styles.footerLogo}>
                  <img
                    src="/assets/img/icon/sky-origin-logo-icon.png"
                    alt=""
                    width={34}
                    height={34}
                  />
                  <span>深空起源</span>
                </div>
                <p className={styles.footerDesc}>
                  {intl.formatMessage({ id: 'footer.description' })}
                </p>
                <div className={styles.footerSocial}>
                  <a
                    href="mailto:1260213657@qq.com"
                    className={styles.socialLink}
                  >
                    <MailOutlined />
                  </a>
                  <a href="tel:13066969681" className={styles.socialLink}>
                    <PhoneOutlined />
                  </a>
                </div>
              </div>
            </Col>

            {/* Navigation Column */}
            <Col xs={24} sm={12} lg={6}>
              <div className={styles.footerWidget}>
                <h4 className={styles.footerTitle}>
                  {intl.formatMessage({ id: 'footer.navigation' })}
                </h4>
                <ul className={styles.footerLinks}>
                  {footerLinks.navigation.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>

            {/* Contact Column */}
            <Col xs={24} sm={12} lg={6}>
              <div className={styles.footerWidget}>
                <h4 className={styles.footerTitle}>
                  {intl.formatMessage({ id: 'footer.contact' })}
                </h4>
                <ul className={styles.footerContact}>
                  {footerLinks.contact.map((item, index) => (
                    <li key={index} className={styles[item.type]}>
                      {item.type === 'address' && <EnvironmentOutlined />}
                      {item.type === 'email' && <MailOutlined />}
                      {item.type === 'phone' && <PhoneOutlined />}
                      {item.type === 'address' ? (
                        item.label
                      ) : (
                        <CopyContact value={item.label} />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Col>

            {/* Newsletter Column */}
            <Col xs={24} sm={12} lg={6}>
              <div className={styles.footerWidget}>
                <h4 className={styles.footerTitle}>
                  {intl.formatMessage({ id: 'footer.subscribeNewsletter' })}
                </h4>
                <NewsletterForm
                  formClassName={styles.newsletterForm}
                  inputClassName={styles.newsletterInput}
                  buttonClassName={styles.newsletterBtn}
                />
              </div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <div className={styles.container}>
          <div className={styles.copyright}>
            <p className={styles.filingLinks}>
              <a
                href="https://beian.miit.gov.cn/#/Integrated/index"
                target="_blank"
                rel="noopener noreferrer"
              >
                ICP备案/许可证号：粤ICP备2026175852号-1
              </a>
              <a
                href="https://beian.mps.gov.cn/#/query/webSearch?code=44030002019536"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/assets/img/common/public-security-filing.png"
                  alt=""
                  width={18}
                  height={20}
                />
                粤公网安备44030002019536号
              </a>
            </p>
            <p>
              {intl.formatMessage({ id: 'footer.copyright' })} &copy;{' '}
              {currentYear}
              {/* <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer">
                Colorlib
              </a> */}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
