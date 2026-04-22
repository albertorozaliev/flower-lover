import { Link } from 'react-router-dom'
import styles from './CatalogCard.module.css'

function CatalogCard({ title, items, className = '' }) {
  return (
    <article className={`${styles.card} ${className}`}>
      <h3 className={styles.title}>{title}</h3>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>

      <Link to="/catalog" className={styles.link}>
        Смотреть каталог
      </Link>
    </article>
  )
}

export default CatalogCard
