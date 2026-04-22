import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../../components/layout/Header/Header'
import Footer from '../../components/layout/Footer/Footer'
import { products } from '../../data/products'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import styles from './ProductPage.module.css'
import productLeaf from '../../assets/images/CatalogPage/list.png'

const extras = [
  {
    id: 'fertilizer',
    title: 'Удобрения для срезанных цветов',
    text: 'При указании об этом в пожеланиях к букету, мы приложим пакетик удобрения для вас',
  },
  {
    id: 'card',
    title: 'Подпишем открытку',
    text: 'В пожеланиях к букету укажите текст, какой хотите разместить и выберите на сайте саму открытку',
  },
  {
    id: 'photo',
    title: 'Фото букета перед отправкой',
    text: 'В примечании к заказу укажите об этом и мы отправим фото готового букета перед доставкой. В праздничные дни в связи с большой загруженностью такой возможности нет',
  },
  {
    id: 'surprise',
    title: 'Букет-сюрприз',
    text: 'Если хотите, чтобы получатель не знал, что ему вручат а также от кого, то укажите об этом в примечании к заказу',
  },
]

const deliveryItems = {
  paymentMethods: [
    'Банковской картой при оформлении заказа через сайт',
    'Наличными или банковской картой при самовывозе',
    'Наличными при доставке курьером',
  ],
  deliveryCost: [
    {
      primary: 'Бесплатно',
      secondary: 'при заказе на сумму от 5000 рублей',
    },
    {
      primary: '500 рублей',
      secondary: 'при заказе на сумму менее 5000 рублей',
    },
    {
      secondary:
        'Возможность, сроки и стоимость доставки за пределы МКАД, доставки в ночное время, праздники оговариваются с менеджером',
    },
    {
      secondary:
        'Так же вы можете забрать ваш заказ самостоятельно по адресу: г. Москва, ул. Тимирязева д. 67, комн. 112 ежедневно с 10.00 до 21.00',
    },
  ],
}

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    })
  }, [])

  const product = useMemo(
    () => products.find((item) => item.id === id) ?? products[0],
    [id],
  )

  const recommendedProducts = useMemo(
    () => products.filter((item) => item.id !== product.id),
    [product.id],
  )

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState([])
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('delivery')
  const [recommendStartIndex, setRecommendStartIndex] = useState(0)
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [reviewForm, setReviewForm] = useState({
    comment: '',
    name: '',
    email: '',
  })

  const visibleRecommendedProducts = useMemo(() => {
    if (!recommendedProducts.length) {
      return []
    }

    return Array.from({ length: Math.min(4, recommendedProducts.length) }, (_, index) => {
      const productIndex = (recommendStartIndex + index) % recommendedProducts.length
      return recommendedProducts[productIndex]
    })
  }, [recommendStartIndex, recommendedProducts])

  useEffect(() => {
    setRecommendStartIndex(0)
  }, [product.id])

  const currentImage = product.images[activeImageIndex]

  const openViewer = (index = 0) => {
    setActiveImageIndex(index)
    setIsViewerOpen(true)
  }

  const closeViewer = () => {
    setIsViewerOpen(false)
  }

  const showPrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1,
    )
  }

  const showNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1,
    )
  }

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  const toggleExtra = (extraId) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId)
        ? prev.filter((item) => item !== extraId)
        : [...prev, extraId],
    )
  }

  const handleReviewChange = (field) => (event) => {
    setReviewForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }))
  }

  const handleReviewSubmit = (event) => {
    event.preventDefault()

    console.log('Review submit:', {
      productId: product.id,
      rating,
      ...reviewForm,
    })

    setRating(0)
    setHoveredRating(0)
    setReviewForm({
      comment: '',
      name: '',
      email: '',
    })
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
  }

  const showPrevRecommended = () => {
    setRecommendStartIndex((prev) =>
      prev === 0 ? Math.max(recommendedProducts.length - 1, 0) : prev - 1,
    )
  }

  const showNextRecommended = () => {
    setRecommendStartIndex((prev) =>
      recommendedProducts.length ? (prev + 1) % recommendedProducts.length : 0,
    )
  }

  return (
    <>
      <div className={styles.page}>
        <Header />

        <main className={styles.main}>
          <div className={styles.glowLeft} />
          <div className={styles.glowRight} />
          <div className={styles.glowBottom} />

          <section className={styles.productSection}>
            <div className={styles.breadcrumbs}>
              <Link to="/home">Главная</Link>
              <span>/</span>
              <Link to="/catalog">Каталог букетов</Link>
              <span>/</span>
              <Link to="/catalog">Популярное</Link>
              <span>/</span>
              <span>{product.title}</span>
            </div>

            <div className={styles.productLayout}>
              <div className={styles.galleryColumn}>
                <button
                  type="button"
                  className={styles.galleryArrow}
                  onClick={showPrevImage}
                  aria-label="Предыдущее изображение"
                >
                  ↑
                </button>

                <div className={styles.thumbs}>
                  {product.images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      className={`${styles.thumbButton} ${
                        index === activeImageIndex ? styles.thumbButtonActive : ''
                      }`}
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <img src={image} alt={`${product.title} ${index + 1}`} />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.galleryArrow}
                  onClick={showNextImage}
                  aria-label="Следующее изображение"
                >
                  ↓
                </button>
              </div>

              <button
                type="button"
                className={styles.mainImageWrap}
                onClick={() => openViewer(activeImageIndex)}
                aria-label="Открыть изображение"
              >
                <img
                  src={currentImage}
                  alt={product.title}
                  className={styles.mainImage}
                />
              </button>

              <div className={styles.infoColumn}>
                <button
                  type="button"
                  className={styles.backButton}
                  onClick={() => navigate('/catalog')}
                >
                  ← Назад
                </button>

                <h1 className={styles.title}>{product.title}</h1>

                <div className={styles.priceRow}>
                  <span className={styles.price}>{formatPrice(product.price)}</span>
                  {product.oldPrice ? (
                    <span className={styles.oldPrice}>
                      {formatPrice(product.oldPrice)}
                    </span>
                  ) : null}
                </div>

                <p className={styles.metaText}>
                  <strong>Состав:</strong> {product.composition}.
                </p>

                <p className={styles.description}>{product.description}</p>

                <p className={styles.smallText}>
                  <strong>Категории:</strong> {product.categories.join(', ')}
                  <br />
                  <strong>Метки:</strong> {product.tags.join(', ')}
                </p>

                <div className={styles.actionsRow}>
                  <button
                    type="button"
                    className={styles.addToCartButton}
                    onClick={handleAddToCart}
                  >
                    В корзину
                  </button>

                  <div className={styles.quantityBox}>
                    <button type="button" onClick={decreaseQuantity}>
                      –
                    </button>
                    <span>{quantity}</span>
                    <button type="button" onClick={increaseQuantity}>
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.extrasSection}>
            <h2 className={styles.extrasTitle}>Дополнительно к заказу:</h2>

            <div className={styles.extrasGrid}>
              {extras.map((extra) => {
                const isSelected = selectedExtras.includes(extra.id)

                return (
                  <button
                    key={extra.id}
                    type="button"
                    className={`${styles.extraCard} ${
                      isSelected ? styles.extraCardActive : ''
                    }`}
                    onClick={() => toggleExtra(extra.id)}
                  >
                    <span
                      className={`${styles.extraDot} ${
                        isSelected ? styles.extraDotActive : ''
                      }`}
                    />

                    <span className={styles.extraCardTitle}>{extra.title}</span>
                    <span className={styles.extraCardText}>{extra.text}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className={styles.productDetailsSection}>
            <div className={styles.productDetailsHead}>
              <div className={styles.productDetailsTabs}>
                <button
                  type="button"
                  className={`${styles.productDetailsTab} ${
                    activeTab === 'delivery' ? styles.productDetailsTabActive : ''
                  }`}
                  onClick={() => setActiveTab('delivery')}
                >
                  Доставка и оплата
                </button>

                <button
                  type="button"
                  className={`${styles.productDetailsTab} ${
                    activeTab === 'reviews' ? styles.productDetailsTabActive : ''
                  }`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Отзывы (0)
                </button>
              </div>
            </div>

            <div className={styles.productDetailsBody}>
              <img
                src={productLeaf}
                alt=""
                aria-hidden="true"
                className={styles.productDetailsLeaf}
              />

              {activeTab === 'delivery' ? (
                <div className={styles.deliveryContent}>
                  <div className={styles.deliveryTextContent}>
                    <div className={styles.deliveryBlock}>
                      <h3 className={styles.deliveryTitle}>Способы оплаты:</h3>

                      <ul className={styles.deliveryList}>
                        {deliveryItems.paymentMethods.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.deliveryBlock}>
                      <h3 className={styles.deliveryTitle}>Стоимость доставки:</h3>

                      <ul className={styles.deliveryList}>
                        {deliveryItems.deliveryCost.map((item, index) => (
                          <li key={index}>
                            {item.primary ? (
                              <>
                                <strong>{item.primary}</strong> — {item.secondary}
                              </>
                            ) : (
                              item.secondary
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.deliveryBlock}>
                      <h3 className={styles.deliveryTitle}>Условия доставки:</h3>

                      <p className={styles.deliveryText}>
                        Доставка осуществляется по городу Москва в пределах МКАД
                        <span className={styles.deliveryAccent}>
                          {' '}
                          в любой день с 09.00 до 22.00.
                        </span>
                      </p>

                      <p className={styles.deliveryText}>
                        Доставка в ночное время осуществляется по договоренности с оператором.
                      </p>
                    </div>
                  </div>

                  <div className={styles.recommendSection}>
                    <h3 className={styles.recommendTitle}>Вам может понравиться:</h3>

                    <div className={styles.recommendSlider}>
                      <button
                        type="button"
                        className={`${styles.recommendArrow} ${styles.recommendArrowLeft}`}
                        aria-label="Предыдущие товары"
                        onClick={showPrevRecommended}
                      >
                        ←
                      </button>

                      <div className={styles.recommendGrid}>
                        {visibleRecommendedProducts.map((item) => (
                          <article key={item.id} className={styles.recommendCard}>
                            <Link
                              to={`/catalog/${item.id}`}
                              className={styles.recommendImageWrap}
                            >
                              <img
                                src={item.images[0]}
                                alt={item.title}
                                className={styles.recommendImage}
                              />
                            </Link>

                            <Link
                              to={`/catalog/${item.id}`}
                              className={styles.recommendName}
                            >
                              {item.title}
                            </Link>

                            <div className={styles.recommendPriceRow}>
                              <span className={styles.recommendPrice}>
                                {formatPrice(item.price)}
                              </span>

                              {item.oldPrice ? (
                                <span className={styles.recommendOldPrice}>
                                  {formatPrice(item.oldPrice)}
                                </span>
                              ) : null}
                            </div>

                            <button
                              type="button"
                              className={styles.recommendButton}
                              onClick={() => addItem(item)}
                            >
                              В корзину
                            </button>
                          </article>
                        ))}
                      </div>

                      <button
                        type="button"
                        className={`${styles.recommendArrow} ${styles.recommendArrowRight}`}
                        aria-label="Следующие товары"
                        onClick={showNextRecommended}
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={styles.reviewsContent}>
                  <p className={styles.reviewsEmpty}>Отзывов пока нет</p>

                  <div className={styles.reviewFormBlock}>
                    <h3 className={styles.reviewFormTitle}>
                      Будьте первым, кто оставил отзыв на “{product.title}”
                    </h3>

                    <p className={styles.reviewFormSubtitle}>
                      Ваш адрес email не будет опубликован. Обязательные поля помечены *
                    </p>

                    <form className={styles.reviewForm} onSubmit={handleReviewSubmit}>
                      <div className={styles.ratingBlock}>
                        <span className={styles.ratingLabel}>Ваша оценка:</span>

                        <div className={styles.ratingStars}>
                          {[1, 2, 3, 4, 5].map((star) => {
                            const isActive = star <= (hoveredRating || rating)

                            return (
                              <button
                                key={star}
                                type="button"
                                className={`${styles.ratingStar} ${
                                  isActive ? styles.ratingStarActive : ''
                                }`}
                                onMouseEnter={() => setHoveredRating(star)}
                                onMouseLeave={() => setHoveredRating(0)}
                                onClick={() => setRating(star)}
                                aria-label={`Оценка ${star}`}
                              >
                                ★
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <label className={styles.reviewField}>
                        <span className={styles.reviewLabel}>Ваш отзыв*</span>
                        <textarea
                          className={`${styles.reviewInput} ${styles.reviewTextarea}`}
                          placeholder="Введите комментарий"
                          value={reviewForm.comment}
                          onChange={handleReviewChange('comment')}
                          required
                        />
                      </label>

                      <label className={styles.reviewField}>
                        <span className={styles.reviewLabel}>Имя*</span>
                        <input
                          type="text"
                          className={styles.reviewInput}
                          placeholder="Введите ваше имя"
                          value={reviewForm.name}
                          onChange={handleReviewChange('name')}
                          required
                        />
                      </label>

                      <label className={styles.reviewField}>
                        <span className={styles.reviewLabel}>E-mail*</span>
                        <input
                          type="email"
                          className={styles.reviewInput}
                          placeholder="Введите вашу почту"
                          value={reviewForm.email}
                          onChange={handleReviewChange('email')}
                          required
                        />
                      </label>

                      <button type="submit" className={styles.reviewSubmit}>
                        Отправить
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>

        {isViewerOpen ? (
          <div className={styles.viewerOverlay} onClick={closeViewer}>
            <div
              className={styles.viewerContent}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className={styles.viewerClose}
                onClick={closeViewer}
                aria-label="Закрыть просмотр"
              >
                ×
              </button>

              <button
                type="button"
                className={`${styles.viewerArrow} ${styles.viewerArrowLeft}`}
                onClick={showPrevImage}
                aria-label="Предыдущее изображение"
              >
                ‹
              </button>

              <img
                src={currentImage}
                alt={product.title}
                className={styles.viewerImage}
              />

              <button
                type="button"
                className={`${styles.viewerArrow} ${styles.viewerArrowRight}`}
                onClick={showNextImage}
                aria-label="Следующее изображение"
              >
                ›
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <Footer />
    </>
  )
}

export default ProductPage
