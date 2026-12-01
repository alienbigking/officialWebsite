import React from 'react'
import { Row, Col, Carousel } from 'antd'
import { useIntl } from '@umijs/max'
import ProjectQuotes from '@/components/ProjectQuotes/ProjectQuotes'
import ShowcaseImageCarousel from '@/components/ShowcaseImageCarousel'
import styles from './services.less'

const Services: React.FC = () => {
  const intl = useIntl()
  const roboticsImages = {
    card1: '/assets/img/tech/tech-ai-lab.jpg',
    card2: '/assets/img/tech/tech-laptop-code.jpg',
    card3: '/assets/img/tech/tech-data-dashboard.jpg',
    card4: '/assets/img/tech/tech-motherboard.jpg',
    card5: '/assets/img/tech/tech-cloud-infra.jpg',
    card6: '/assets/img/tech/tech-automation.jpg',
    card7: '/assets/img/tech/tech-software.jpg',
    card8: '/assets/img/tech/demo-mobile-interface.jpg',
    card9: '/assets/img/tech/hardware-embedded-board.jpg',
    instagram1: '/assets/img/tech/tech-ai-lab.jpg',
    instagram2: '/assets/img/tech/tech-dev-desk.jpg',
    instagram3: '/assets/img/tech/tech-motherboard.jpg',
    instagram4: '/assets/img/tech/tech-laptop-code.jpg',
    instagram5: '/assets/img/tech/tech-cyber-ai.jpg',
    instagram6: '/assets/img/tech/tech-automation.jpg'
  }

  // 服务数据
  const services = [
    {
      id: 7,
      title: intl.formatMessage({ id: 'services.cards.item7.title' }),
      description: intl.formatMessage({ id: 'services.cards.item7.desc' }),
      image: roboticsImages.card7
    },
    {
      id: 8,
      title: intl.formatMessage({ id: 'services.cards.item8.title' }),
      description: intl.formatMessage({ id: 'services.cards.item8.desc' }),
      image: roboticsImages.card8
    },
    {
      id: 9,
      title: intl.formatMessage({ id: 'services.cards.item9.title' }),
      description: intl.formatMessage({ id: 'services.cards.item9.desc' }),
      image: roboticsImages.card9
    },
    {
      id: 1,
      title: intl.formatMessage({ id: 'services.cards.item1.title' }),
      description: intl.formatMessage({ id: 'services.cards.item1.desc' }),
      image: roboticsImages.card1
    },
    {
      id: 2,
      title: intl.formatMessage({ id: 'services.cards.item2.title' }),
      description: intl.formatMessage({ id: 'services.cards.item2.desc' }),
      image: roboticsImages.card2
    },
    {
      id: 3,
      title: intl.formatMessage({ id: 'services.cards.item3.title' }),
      description: intl.formatMessage({ id: 'services.cards.item3.desc' }),
      image: roboticsImages.card3
    },
    {
      id: 4,
      title: intl.formatMessage({ id: 'services.cards.item4.title' }),
      description: intl.formatMessage({ id: 'services.cards.item4.desc' }),
      image: roboticsImages.card4
    },
    {
      id: 5,
      title: intl.formatMessage({ id: 'services.cards.item5.title' }),
      description: intl.formatMessage({ id: 'services.cards.item5.desc' }),
      image: roboticsImages.card5
    },
    {
      id: 6,
      title: intl.formatMessage({ id: 'services.cards.item6.title' }),
      description: intl.formatMessage({ id: 'services.cards.item6.desc' }),
      image: roboticsImages.card6
    }
  ]

  const testimonials = [
    {
      id: 1,
      title: intl.formatMessage({ id: 'services.testimonial.item1.title' }),
      text: intl.formatMessage({ id: 'services.testimonial.item1.text' })
    },
    {
      id: 2,
      title: intl.formatMessage({ id: 'services.testimonial.item2.title' }),
      text: intl.formatMessage({ id: 'services.testimonial.item2.text' })
    }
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

  return (
    <main className={styles.services}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>
            {intl.formatMessage({ id: 'services.explore' })}
          </p>
          <h1 className={styles.heroTitle}>
            {intl.formatMessage({ id: 'services.title' })}
          </h1>
        </div>
      </div>

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            {intl.formatMessage({ id: 'services.sectionTitle' })}
          </h2>
          <Row gutter={[24, 24]}>
            {services.map((service) => (
              <Col key={service.id} xs={24} md={8}>
                <div className={styles.serviceCard}>
                  <div className={styles.serviceImage}>
                    <img src={service.image} alt={service.title} />
                  </div>
                  <div className={styles.serviceContent}>
                    <h5>{service.title}</h5>
                    <p>{service.description}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className={styles.testimonialSection}>
        <div className={styles.container}>
          <Carousel autoplay autoplaySpeed={5000} dots={false}>
            {testimonials.map((item) => (
              <div key={item.id}>
                <div className={styles.testimonialItem}>
                  <h2>
                    {intl.formatMessage({ id: 'common.customerQuestions' })}
                  </h2>
                  <h3>{item.title}</h3>
                  <p className={styles.testimonialText}>{item.text}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <ProjectQuotes styles={styles} />

      {/* Instagram Section */}
      <ShowcaseImageCarousel
        images={instagramImages}
        className={styles.instagramSection}
      />
    </main>
  )
}

export default Services
