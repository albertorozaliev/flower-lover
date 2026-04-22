import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import flower1 from '../../../assets/images/HomePage/flower_1.png'
import flower2 from '../../../assets/images/HomePage/flower_2.png'
import flower3 from '../../../assets/images/HomePage/flower_3.png'
import popularBg from '../../../assets/images/HomePage/popular.png'
import styles from './PopularSection.module.css'

const products = [
  {
    id: 1,
    image: flower1,
    title: 'Лучший день',
    price: '167.000 ₽',
    badge: 'NEW',
    badgeVariant: 'pink',
  },
  {
    id: 2,
    image: flower2,
    title: 'Лучший день',
    price: '167.000 ₽',
  },
  {
    id: 3,
    image: flower3,
    title: 'Лучший день',
    price: '167.000 ₽',
    oldPrice: '187.000 ₽',
    badge: 'SALE',
    badgeVariant: 'green',
  },
]

function PopularSection() {
  return (
    <section className={styles.popularSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span>Популярные</span>
            <span>букеты</span>
          </h2>

          <p className={styles.subtitle}>
            Самые любимые композиции наших клиентов
          </p>
        </div>

        <div className={styles.cardsArea}>
          <img
            className={styles.decorImage}
            src={popularBg}
            alt=""
            aria-hidden="true"
          />


          <div className={styles.cards}>
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>

        <Link to="/catalog" className={styles.catalogLink}>
          <span>Смотреть весь каталог</span>
          <span className={styles.catalogArrow} />
        </Link>
      </div>
    </section>
  )
}

export default PopularSection
