import styles from './SpecialOccasionSection.module.css'
import image1 from '../../../assets/images/HomePage/special_1.png'
import image2 from '../../../assets/images/HomePage/special_2.png'
import image3 from '../../../assets/images/HomePage/special_3.png'
import image4 from '../../../assets/images/HomePage/special_4.png'

function SpecialOccasionSection() {
  return (
    <section className={styles.specialSection}>
      <div className={styles.container}>
        <div className={styles.headingBlock}>
          <h2 className={styles.title}>
            <span>Особенный</span>
            <span>повод?</span>
          </h2>
          <div className={styles.titleLine} />
        </div>

        <div className={styles.content}>
          <div className={styles.textColumn}>
            <p className={styles.description}>
              Мы готовы прийти на помощь и собрать уникальный букет, на любой
              вкус, бюджет и для любого события по вашему индивидуальному заказу.
            </p>

            <ul className={styles.list}>
              <li>Учтём даже самые изысканные пожелания;</li>
              <li>
                Подберём свежайшие цветы и сделаем уникальный букет или
                композицию;
              </li>
              <li>Оплатить можно при получении или онлайн на сайте</li>
            </ul>

            <div className={styles.buttonWrap}>
             
              <button className={styles.button} type="button">
                Собрать индивидуальный букет
              </button>
            </div>
          </div>

          <div className={styles.gallery}>
            <div className={styles.topRow}>
              <div className={`${styles.imageCard} ${styles.imageTopRight}`}>
                <img src={image1} alt="Подарочная упаковка" />
              </div>
            </div>

            <div className={styles.bottomRow}>
              <div className={`${styles.imageCard} ${styles.imageLarge}`}>
                <img src={image2} alt="Композиция с цветами и фруктами" />
              </div>

              <div className={`${styles.imageCard} ${styles.imageNarrow}`}>
                <img src={image3} alt="Открытка и цветы" />
              </div>

              <div className={`${styles.imageCard} ${styles.imageWide}`}>
                <img src={image4} alt="Праздничная композиция" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpecialOccasionSection