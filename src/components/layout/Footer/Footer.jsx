import { Link } from 'react-router-dom'
import logoIcon from '../../../assets/icons/header.png'
import styles from './Footer.module.css'

const catalogLinks = [
  'Популярное',
  'Сухоцветы',
  'Букеты роз',
  'Композиции из цветов',
  'Индивидуальный букет',
  'Букет на праздник',
  'Упаковка подарков',
  'Шары',
  'Открытки',
  'Конверты',
]

const bouquetLinks = [
  'Для девушки',
  'Для мужчины',
  'Для жены',
  'Для мамы',
  'Для коллеги',
  'Для начальника',
  'Для дочки',
  'Для детей',
  'Для женщины',
]

const infoLinks = [
  'Доставка и оплата',
  'О нас',
  'FAQ',
  'Контакты',
  'Для корпоративных клиентов',
]

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandColumn}>
          <Link className={styles.logo} to="/home" aria-label="Flower Lover">
            <img src={logoIcon} alt="Flower Lover logo" />
          </Link>

          <div className={styles.requisitesBlock}>
            <h3 className={styles.columnTitle}>Реквизиты</h3>

            <p className={styles.requisitesText}>
              ООО «ЛОВЕФЛОВЕР 220035, Республика Беларусь, г. Минск, ул. Тимирязева д. 67,
              комн. 112 (пом.11) УНП 193263781, Р/С BY55MTBK301200010093300096372 ЗАО
              «МТБАНК», БИК MTBKBY22 220007, г. Минск, улица Толстого
            </p>
          </div>
        </div>

        <div className={styles.linksColumn}>
          <h3 className={styles.columnTitle}>Каталог</h3>

          <nav className={styles.linksList} aria-label="Ссылки каталога">
            {catalogLinks.map((item) => (
              <Link key={item} to="/catalog" className={styles.link}>
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.linksColumn}>
          <h3 className={styles.columnTitle}>Букет</h3>

          <nav className={styles.linksList} aria-label="Ссылки по букетам">
            {bouquetLinks.map((item) => (
              <Link key={item} to="/catalog" className={styles.link}>
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.infoColumn}>
          <nav className={styles.infoNav} aria-label="Информация">
            {infoLinks.map((item) => (
              <a key={item} href="#" className={styles.infoLink}>
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.contactsColumn}>
          <a className={styles.email} href="mailto:zakaz@loverflower.by">
            zakaz@loverflower.by
          </a>

          <p className={styles.contactNote}>
            Доставка 24/7 по договорённости с оператором
          </p>

          <p className={styles.address}>ул. Тимирязева 67</p>

          <p className={styles.schedule}>
            <span>10:00 до 21:00</span>
            <span>Без выходных</span>
          </p>

          <a className={styles.phone} href="tel:+375291136969">
            +375 (29) 113-69-69
          </a>

          <p className={styles.contactNote}>Приём звонков круглосуточно</p>

          <div className={styles.socials} aria-label="Социальные сети">
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              IG
            </a>
            <a href="#" className={styles.socialLink} aria-label="WhatsApp">
              WA
            </a>
            <a href="#" className={styles.socialLink} aria-label="Телефон">
              PH
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
