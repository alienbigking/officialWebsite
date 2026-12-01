import React, { useEffect, useState } from 'react'
import { Form, Input, Button, message, Row, Col } from 'antd'
import {
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined
} from '@ant-design/icons'
import { useIntl, useLocation } from '@umijs/max'
import CopyContact from '@/components/CopyContact/CopyContact'
import { contactService } from '../services'
import type { IContactFormParams } from '../types/contact'
import styles from './contact.less'

const Contact: React.FC = () => {
  const [form] = Form.useForm<IContactFormParams>()
  const [submitting, setSubmitting] = useState(false)
  const intl = useIntl()
  const { search, hash } = useLocation()
  const quote = new URLSearchParams(search).get('quote')
  const quoteSubject =
    quote === 'software' || quote === 'robotics'
      ? intl.formatMessage({ id: `quotes.${quote}.subject` })
      : undefined

  // 从报价卡进入时定位到咨询表单。
  useEffect(() => {
    if (hash === '#contact-form') {
      document
        .getElementById('contact-form')
        ?.scrollIntoView({ block: 'start' })
    }
  }, [hash, quote])

  const contactInfo = [
    {
      icon: <EnvironmentOutlined />,
      title: intl.formatMessage({ id: 'contact.info.address.title' }),
      text: intl.formatMessage({ id: 'contact.info.address.text' })
    },
    {
      icon: <PhoneOutlined />,
      copyable: true,
      title: intl.formatMessage({ id: 'contact.info.phone.title' }),
      text: intl.formatMessage({ id: 'contact.info.phone.text' })
    },
    {
      icon: <MailOutlined />,
      copyable: true,
      title: intl.formatMessage({ id: 'contact.info.email.title' }),
      text: intl.formatMessage({ id: 'contact.info.email.text' })
    }
  ]

  // 将留言提交到后台，确认保存成功后清空表单。
  const onFinish = async (values: IContactFormParams) => {
    if (submitting) return

    setSubmitting(true)
    try {
      await contactService.submitForm(values)

      message.success(intl.formatMessage({ id: 'contact.messageSent' }))
      form.resetFields()
    } catch {
      message.error(intl.formatMessage({ id: 'contact.submissionFailed' }))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className={styles.contact}>
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>
            {intl.formatMessage({ id: 'contact.explore' })}
          </p>
          <h1 className={styles.heroTitle}>
            {intl.formatMessage({ id: 'contact.title' })}
          </h1>
        </div>
      </div>

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.mapWrapper}>
            <iframe
              title={intl.formatMessage({ id: 'contact.mapTitle' })}
              src="https://www.google.com/maps?q=Shenzhen%2C%20Guangdong%2C%20China&ll=22.5431%2C114.0579&z=12&output=embed"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <h2 id="contact-form" className={styles.sectionTitle}>
            {intl.formatMessage({ id: 'contact.getInTouch' })}
          </h2>
          <p className={styles.projectIntro}>
            {intl.formatMessage({ id: 'contact.projectIntro' })}
          </p>

          <Row gutter={[32, 32]}>
            <Col xs={24} lg={16}>
              <div className={styles.formWrapper}>
                <Form
                  key={quoteSubject}
                  form={form}
                  initialValues={{ subject: quoteSubject }}
                  onFinish={onFinish}
                  layout="vertical"
                  className={styles.contactForm}
                >
                  <Form.Item
                    name="message"
                    rules={[
                      {
                        required: true,
                        message: intl.formatMessage({
                          id: 'contact.validation.message'
                        })
                      }
                    ]}
                  >
                    <Input.TextArea
                      rows={6}
                      maxLength={5000}
                      placeholder={intl.formatMessage({
                        id: 'contact.enterMessage'
                      })}
                    />
                  </Form.Item>

                  <Row gutter={16}>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="name"
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'contact.validation.name'
                            })
                          }
                        ]}
                      >
                        <Input
                          maxLength={100}
                          placeholder={intl.formatMessage({
                            id: 'contact.enterName'
                          })}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        name="email"
                        rules={[
                          {
                            required: true,
                            message: intl.formatMessage({
                              id: 'contact.validation.emailRequired'
                            })
                          },
                          {
                            type: 'email',
                            message: intl.formatMessage({
                              id: 'contact.validation.emailInvalid'
                            })
                          }
                        ]}
                      >
                        <Input
                          type="email"
                          maxLength={254}
                          placeholder={intl.formatMessage({
                            id: 'contact.enterEmail'
                          })}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    name="subject"
                    rules={[
                      {
                        required: true,
                        message: intl.formatMessage({
                          id: 'contact.validation.subject'
                        })
                      }
                    ]}
                  >
                    <Input
                      maxLength={160}
                      placeholder={intl.formatMessage({
                        id: 'contact.enterSubject'
                      })}
                    />
                  </Form.Item>

                  <Form.Item className={styles.submitWrapper}>
                    <Button
                      type="primary"
                      htmlType="submit"
                      className={styles.submitBtn}
                      loading={submitting}
                    >
                      {intl.formatMessage({ id: 'contact.send' })}
                    </Button>
                  </Form.Item>
                </Form>
              </div>
            </Col>

            <Col xs={24} lg={8}>
              <div className={styles.infoColumn}>
                {contactInfo.map((info) => (
                  <div key={info.title} className={styles.infoItem}>
                    <span className={styles.infoIcon}>{info.icon}</span>
                    <div>
                      <h3>
                        {info.copyable ? (
                          <CopyContact value={info.title} />
                        ) : (
                          info.title
                        )}
                      </h3>
                      <p>{info.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </main>
  )
}

export default Contact
