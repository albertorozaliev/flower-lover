import Header from '../../layout/Header/Header'
import heroBg from '../../../assets/images/HomePage/hero-bg.png'
import styles from './HeroSection.module.css'

function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.backgroundBase} />
      <div className={styles.backgroundGlow} />

      <Header />

      <div className={styles.heroBody}>
        <div className={styles.centerStage}>
          <p className={styles.titleBack} aria-hidden="true">
            LOVER
          </p>

          <div className={styles.imageWrap}>
            <img className={styles.heroImage} src={heroBg} alt="" aria-hidden="true" />
          </div>

          <p className={styles.titleFront} aria-hidden="true">
            FLOWER
          </p>

          <div className={styles.content}>
            <p className={styles.subtitle}>
              Создаём для тех, кто ценит свежесть и изящество цветка
            </p>

            <button className={styles.ctaButton} type="button">
              Смотреть каталог
            </button>
          </div>
        </div>

        <aside className={styles.sidePanel} aria-label="Контакты и соцсети">
          <div className={styles.socials}>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="WhatsApp">WA</a>
            <a href="#" aria-label="Telegram">TG</a>
          </div>
         
        </aside>
      </div>
    </section>
  )
}

export default HeroSection