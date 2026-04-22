import { Link } from 'react-router-dom'
import Header from '../../components/layout/Header/Header'
import Footer from '../../components/layout/Footer/Footer'
import flowerImage from '../../assets/images/AboutPage/flower.png'
import styles from './AboutPage.module.css'



function AboutPage() {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <img
          src={flowerImage}
          alt=""
          aria-hidden="true"
          className={`${styles.flowerDecor} ${styles.flowerDecorLeft}`}
        />
        <img
          src={flowerImage}
          alt=""
          aria-hidden="true"
          className={`${styles.flowerDecor} ${styles.flowerDecorRight}`}
        />
        <img
          src={flowerImage}
          alt=""
          aria-hidden="true"
          className={`${styles.flowerDecor} ${styles.flowerDecorBottomRight}`}
        />

        <div className={styles.glowLeft} />
        <div className={styles.glowCenter} />
        <div className={styles.glowBottomLeft} />
        <div className={styles.glowBottomRight} />

        <section className={styles.heroSection}>
          <p className={styles.breadcrumbs}>
            <Link to="/home">Главная</Link>
            <span>/</span>
            <span>О нас</span>
          </p>

          <div className={styles.heroContent}>
            <div className={styles.headingBlock}>
              <h1 className={styles.title}>О нас</h1>
              <p className={styles.brand}>Lover Flower</p>
            </div>

            <div className={styles.storyCard}>
              <h2 className={styles.cardLead}>
                Молодая команда разных людей с одинаковыми ценностями.
              </h2>

              <p className={styles.text}>
                Мы считаем, что удовольствие от качества длится дольше, чем
                удовольствие от низкой цены. И поэтому в создание нашей букетерии
                мы вложили всё, чем располагаем: душу, сердце, время и мечты. Мы
                готовы обещать вам только то, что можем сделать. А делаем мы только
                самое качественное, самое интересное и обязательно уникальное.
              </p>

              <p className={styles.text}>
                Мы всегда честны со своими клиентами во всём — в нашем каталоге
                только те букеты, которые вы действительно сможете купить.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.guaranteeSection}>
          <div className={styles.guaranteeCard}>
            <h2 className={styles.subtitle}>Гарантии</h2>

            <p className={styles.text}>
              Каждый цветок уникален и чтобы вы были уверены в качестве, мы
              пришлём вам фотографию именно вашего букета до его отправки
              получателю. Вся предоставленная вами информация конфиденциальна и
              будет известна только нам и курьеру для осуществления доставки.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage
