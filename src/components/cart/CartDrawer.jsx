import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import styles from './CartDrawer.module.css'

function CartDrawer() {
  const {
    items,
    isCartOpen,
    totalPrice,
    closeCart,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart()

  return (
    <>
      <div
        className={`${styles.overlay} ${isCartOpen ? styles.overlayVisible : ''}`}
        onClick={closeCart}
        aria-hidden={!isCartOpen}
      />

      <aside
        className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!isCartOpen}
        aria-label="Корзина"
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Ваша корзина</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeCart}
            aria-label="Закрыть корзину"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          {items.length ? (
            <div className={styles.items}>
              {items.map((item) => (
                <article key={item.id} className={styles.item}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.itemImage}
                  />

                  <div className={styles.itemBody}>
                    <div className={styles.itemTop}>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <span className={styles.itemPrice}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className={styles.itemControls}>
                      <div className={styles.quantityBox}>
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Уменьшить количество ${item.title}`}
                        >
                          –
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Увеличить количество ${item.title}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className={styles.removeButton}
                        onClick={() => removeItem(item.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p className={styles.emptyTitle}>Корзина пока пуста</p>
              <p className={styles.emptyText}>
                Добавьте букет в корзину, и он появится здесь.
              </p>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.totalBlock}>
            <span className={styles.totalLabel}>Предварительный итог:</span>
            <span className={styles.totalValue}>{formatPrice(totalPrice)}</span>
          </div>

          <p className={styles.totalHint}>
            Чтобы узнать стоимость доставки, перейдите к оформлению заказа.
          </p>

          <Link to="/checkout" className={styles.checkoutButton} onClick={closeCart}>
            Оформить заказ
          </Link>

          <Link to="/catalog" className={styles.continueLink} onClick={closeCart}>
            Продолжить покупки
          </Link>
        </div>
      </aside>
    </>
  )
}

export default CartDrawer
