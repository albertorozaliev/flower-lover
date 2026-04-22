import styles from './ProductCard.module.css'

function ProductCard({ image, title, price, oldPrice, badge, badgeVariant }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={image} alt={title} />

        {badge ? (
          <span
            className={`${styles.badge} ${
              badgeVariant === 'green' ? styles.badgeGreen : styles.badgePink
            }`}
          >
            {badge}
          </span>
        ) : null}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.priceRow}>
          <span className={styles.price}>{price}</span>
          {oldPrice ? <span className={styles.oldPrice}>{oldPrice}</span> : null}
        </div>

        <button className={styles.button} type="button">
          В корзину
        </button>
      </div>
    </article>
  )
}

export default ProductCard