import CatalogCard from './CatalogCard/CatalogCard'
import styles from './CatalogSection.module.css'

function CatalogSection() {
  return (
    <section className={styles.catalogSection}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <div className={styles.infoBlock}>
            <h2 className={styles.title}>Каталог</h2>

            <p className={styles.description}>
              У нас самый большой выбор цветов, букетов, открыток и подарков.
              Мы всегда поможем вам подобрать букет для вашего события, наш
              менеджер вас проконсультирует и поможет определиться с выбором.
            </p>

            <p className={styles.note}>
              Ознакомьтесь с нашими разделами каталога
            </p>
          </div>

          <CatalogCard
            className={styles.cardLeft}
            title="Цветы"
            items={[
              'Сборные букеты',
              'Монобукеты',
              'Композиции из цветов',
              'Розы',
              'Свадебные',
            ]}
          />
        </div>

        <div className={styles.rightColumn}>
          <CatalogCard
            className={styles.cardTop}
            title="Готовые букеты из сухоцветов"
            items={['Букеты', 'Для интерьера', 'Композиции']}
          />

          <CatalogCard
            className={styles.cardBottom}
            title="Дополнительно"
            items={['Шары', 'Игрушки', 'Открытки', 'Упаковка']}
          />
        </div>
      </div>
    </section>
  )
}

export default CatalogSection