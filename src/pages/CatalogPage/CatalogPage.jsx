import { useEffect, useMemo, useState } from 'react'
import Header from '../../components/layout/Header/Header'
import Footer from '../../components/layout/Footer/Footer'
import flowerDecor from '../../assets/images/CatalogPage/catalog-flower.png'
import styles from './CatalogPage.module.css'
import basketIcon from '../../assets/icons/basket.png'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'
import { useCart } from '../../hooks/useCart'

const filterGroups = [
  {
    title: 'По свету',
    items: ['Нежные', 'Яркие'],
  },
  {
    title: 'По цвету',
    items: ['Белый', 'Жёлтый', 'Зелёный', 'Розовый', 'Красный', 'Оранжевый', 'Синий'],
  },
  {
    title: 'По формату',
    items: ['Букет', 'В вазе', 'В коробке', 'В корзине', 'Цветы в конверте', 'В ящике'],
  },
  {
    title: 'По цветку',
    items: ['Гипсофилы', 'Альстромерии', 'Тюльпаны', 'Гортензии', 'Пионы', 'Розы'],
  },
]

function CatalogPage() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { addItem, isCartOpen, totalItems, toggleCart } = useCart()

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    if (!normalizedQuery) return products

    return products.filter((product) =>
      product.title.toLowerCase().includes(normalizedQuery)
    )
  }, [products, searchQuery])

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const screenHeight = window.innerHeight

      setShowScrollTop(scrolled > screenHeight * 0.9)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const handleResetFilters = () => {
    setSearchQuery('')
  }

  return (
    <>
      <div className={styles.page}>
        <div className={styles.heroSection}>
          <div className={styles.heroGlowLeft} />
          <div className={styles.heroGlowRight} />

          <img
            src={flowerDecor}
            alt=""
            aria-hidden="true"
            className={styles.leftDecor}
          />

          <img
            src={flowerDecor}
            alt=""
            aria-hidden="true"
            className={styles.rightDecor}
          />

          <Header />

          <div className={styles.heroContent}>
            <div className={styles.breadcrumbs}>Главная / Каталог</div>

            <div className={styles.heroCard}>
              <h1 className={styles.title}>
                <span>Каталог</span>
                <span>букетов</span>
              </h1>

              <p className={styles.heroText}>
                В нашем магазине самый большой выбор букетов для любых событий.
              </p>

              <div className={styles.searchBox}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Поиск по названию товара"
                  className={styles.searchInput}
                />
              </div>
            </div>

            <aside className={styles.sidePanel}>
              <div className={styles.socials}>
                <a href="#" aria-label="Instagram">IG</a>
                <a href="#" aria-label="WhatsApp">WA</a>
                <a href="#" aria-label="Телефон">PH</a>
              </div>
              <button
                className={`${styles.cartButton} ${isCartOpen ? styles.cartButtonShifted : ''}`}
                type="button"
                aria-label="Корзина"
                onClick={toggleCart}
              >
                <img src={basketIcon} alt="Корзина" width={28} height={28} />
                {totalItems ? <span className={styles.cartCount}>{totalItems}</span> : null}
              </button>
            </aside>
          </div>
        </div>

        <section className={styles.catalogSection}>
          <div className={styles.catalogGlowLeft} />
          <div className={styles.catalogGlowBottom} />

          <div className={styles.catalogContainer}>
            <aside className={styles.filters}>
              {filterGroups.map((group) => (
                <div key={group.title} className={styles.filterGroup}>
                  <h3 className={styles.filterTitle}>{group.title}</h3>

                  <div className={styles.filterOptions}>
                    {group.items.map((item) => (
                      <label key={item} className={styles.checkboxRow}>
                        <input type="checkbox" />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <div className={styles.priceBlock}>
                <h3 className={styles.filterTitle}>Стоимость</h3>
                <div className={styles.priceLine} />
                <p className={styles.priceRange}>Цена 500 ₽ – 4000 ₽</p>
              </div>

              <button
                type="button"
                className={styles.resetButton}
                onClick={handleResetFilters}
              >
                Сбросить фильтр
              </button>
            </aside>

            <div className={styles.productsBlock}>
              <div className={styles.sortRow}>
                <button type="button" className={styles.sortButton}>
                  По популярности
                </button>
              </div>

              <div className={styles.productsGrid}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <article key={product.id} className={styles.productCard}>
                      <Link
                        to={`/catalog/${product.id}`}
                        className={styles.productImageWrap}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className={styles.productImage}
                        />

                        {product.badge ? (
                          <span
                            className={`${styles.badge} ${
                              product.badge === 'sale'
                                ? styles.badgeSale
                                : styles.badgeNew
                            }`}
                          >
                            {product.badge.toUpperCase()}
                          </span>
                        ) : null}
                      </Link>

                      <div className={styles.productInfo}>
                        <Link
                          to={`/catalog/${product.id}`}
                          className={styles.productTitleLink}
                        >
                          <h2 className={styles.productTitle}>{product.title}</h2>
                        </Link>

                        <div className={styles.priceRow}>
                          <span className={styles.productPrice}>
                            {formatPrice(product.price)}
                          </span>
                          {product.oldPrice ? (
                            <span className={styles.oldPrice}>
                              {formatPrice(product.oldPrice)}
                            </span>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          className={styles.addToCartButton}
                          onClick={() => addItem(product)}
                        >
                          В корзину
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <p className={styles.emptyState}>
                    По вашему запросу ничего не найдено
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {showScrollTop ? (
          <button
            type="button"
            className={styles.scrollTopButton}
            onClick={handleScrollTop}
            aria-label="Наверх"
          >
            ↑
          </button>
        ) : null}
      </div>

      <Footer />
    </>
  )
}

export default CatalogPage
