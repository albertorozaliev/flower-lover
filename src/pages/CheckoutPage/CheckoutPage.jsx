import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/layout/Header/Header'
import Footer from '../../components/layout/Footer/Footer'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import flowerImage from '../../assets/images/CheckoutPage/flower_1.png'
import styles from './CheckoutPage.module.css'

const initialFormState = {
  customerName: '',
  phone: '',
  email: '',
  recipientPhone: '',
  recipientName: '',
  comment: '',
  deliveryType: 'courier',
  city: 'Москва',
  street: '',
  building: '',
  apartment: '',
  entrance: '',
  deliveryDate: '',
  deliveryTime: '',
  paymentMethod: 'sbp',
}

function formatTimeInput(value) {
  const digitsOnly = value.replace(/\D/g, '').slice(0, 4)

  if (digitsOnly.length <= 2) {
    return digitsOnly
  }

  return `${digitsOnly.slice(0, 2)}:${digitsOnly.slice(2)}`
}

function isValidTime(value) {
  if (!/^\d{2}:\d{2}$/.test(value)) {
    return false
  }

  const [hours, minutes] = value.split(':').map(Number)

  return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59
}

function CheckoutPage() {
  const {
    items,
    totalPrice,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart()

  const [formState, setFormState] = useState(initialFormState)
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const deliveryPrice =
    formState.deliveryType === 'pickup' ? 0 : totalPrice >= 5000 ? 0 : 500
  const discount = 0
  const totalOrderPrice = totalPrice + deliveryPrice - discount

  const errors = useMemo(() => {
    const nextErrors = {}

    if (!formState.customerName.trim()) nextErrors.customerName = true
    if (!formState.phone.trim()) nextErrors.phone = true
    if (!formState.email.trim()) nextErrors.email = true

    if (formState.deliveryType === 'courier') {
      if (!formState.street.trim()) nextErrors.street = true
      if (!formState.building.trim()) nextErrors.building = true
      if (!formState.deliveryDate.trim()) nextErrors.deliveryDate = true
      if (!isValidTime(formState.deliveryTime)) nextErrors.deliveryTime = true
    }

    return nextErrors
  }, [formState])

  const hasErrors = Object.keys(errors).length > 0

  const handleFieldChange = (field) => (event) => {
    const nextValue =
      field === 'deliveryTime'
        ? formatTimeInput(event.target.value)
        : event.target.value

    setFormState((currentState) => ({
      ...currentState,
      [field]: nextValue,
    }))
  }

  const handleDeliveryTypeChange = (event) => {
    const nextDeliveryType = event.target.value

    setFormState((currentState) => ({
      ...currentState,
      deliveryType: nextDeliveryType,
      city: 'Москва',
      street: nextDeliveryType === 'pickup' ? '' : currentState.street,
      building: nextDeliveryType === 'pickup' ? '' : currentState.building,
      apartment: nextDeliveryType === 'pickup' ? '' : currentState.apartment,
      entrance: nextDeliveryType === 'pickup' ? '' : currentState.entrance,
      deliveryDate: nextDeliveryType === 'pickup' ? '' : currentState.deliveryDate,
      deliveryTime: nextDeliveryType === 'pickup' ? '' : currentState.deliveryTime,
    }))
  }

  const handlePaymentMethodChange = (event) => {
    setFormState((currentState) => ({
      ...currentState,
      paymentMethod: event.target.value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitAttempted(true)

    if (hasErrors || !items.length) {
      return
    }

    console.log('Checkout submit:', {
      ...formState,
      totalPrice,
      deliveryPrice,
      totalOrderPrice,
      items,
    })
  }

  const getFieldClassName = (field, hasValue) => {
    const isFilled = hasValue ?? Boolean(formState[field]?.trim())
    const hasError = submitAttempted && errors[field]

    return [
      styles.fieldControl,
      isFilled ? styles.fieldFilled : '',
      hasError ? styles.fieldError : '',
    ]
      .filter(Boolean)
      .join(' ')
  }

  return (
    <>
      <div className={styles.page}>
        <Header />

        <main className={styles.main}>
          <img
            src={flowerImage}
            alt=""
            aria-hidden="true"
            className={`${styles.flowerDecor} ${styles.flowerDecorLeft}`}
          />
          <img
            src={flowerImage}
            alt=""
            aria-hidden="true"
            className={`${styles.flowerDecor} ${styles.flowerDecorRight}`}
          />

          <div className={styles.glowTop} />
          <div className={styles.glowBottom} />

          <section className={styles.heroSection}>
            <p className={styles.breadcrumbs}>
              <Link to="/home">Главная</Link>
              <span>/</span>
              <span>Оформление заказа</span>
            </p>
            <h1 className={styles.heroTitle}>Оформление заказа</h1>
          </section>

          <section className={styles.checkoutSection}>
            <div className={styles.checkoutGrid}>
              <form className={styles.formColumn} noValidate onSubmit={handleSubmit}>
                <h2 className={styles.sectionTitle}>Оформление заказа</h2>

                <div className={styles.formGroup}>
                  <h3 className={styles.groupTitle}>Контактные данные</h3>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Ваше имя*</span>
                    <input
                      type="text"
                      value={formState.customerName}
                      onChange={handleFieldChange('customerName')}
                      placeholder="Введите ваше имя"
                      className={getFieldClassName('customerName')}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Ваш телефон*</span>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={handleFieldChange('phone')}
                      placeholder="+7 (977) 777-77-77"
                      className={getFieldClassName('phone')}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Ваш e-mail*</span>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={handleFieldChange('email')}
                      placeholder="Введите вашу почту"
                      className={getFieldClassName('email')}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      Телефон получателя (необязательно)
                    </span>
                    <input
                      type="tel"
                      value={formState.recipientPhone}
                      onChange={handleFieldChange('recipientPhone')}
                      placeholder="+7 (977) 777-77-77"
                      className={getFieldClassName('recipientPhone')}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>
                      Имя получателя (необязательно)
                    </span>
                    <input
                      type="text"
                      value={formState.recipientName}
                      onChange={handleFieldChange('recipientName')}
                      placeholder="Введите имя получателя"
                      className={getFieldClassName('recipientName')}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Комментарий к заказу</span>
                    <textarea
                      value={formState.comment}
                      onChange={handleFieldChange('comment')}
                      placeholder="Примечание к вашему заказу, особые пожелания отделу доставки"
                      className={`${getFieldClassName('comment')} ${styles.textarea}`}
                    />
                  </label>
                </div>

                <div className={styles.formGroup}>
                  <h3 className={styles.groupTitle}>Доставка</h3>

                  <div className={styles.radioGroup}>
                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="deliveryType"
                        value="pickup"
                        checked={formState.deliveryType === 'pickup'}
                        onChange={handleDeliveryTypeChange}
                      />
                      <span>Самовывоз</span>
                    </label>

                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="deliveryType"
                        value="courier"
                        checked={formState.deliveryType === 'courier'}
                        onChange={handleDeliveryTypeChange}
                      />
                      <span>Доставка курьером</span>
                    </label>
                  </div>

                  {formState.deliveryType === 'courier' ? (
                    <div className={styles.deliveryFields}>
                      <label className={styles.field}>
                        <span className={styles.fieldLabel}>Город</span>
                        <input
                          type="text"
                          value={formState.city}
                          readOnly
                          className={getFieldClassName('city', true)}
                        />
                      </label>

                      <label className={styles.field}>
                        <span className={styles.fieldLabel}>Улица*</span>
                        <input
                          type="text"
                          value={formState.street}
                          onChange={handleFieldChange('street')}
                          placeholder="Введите улицу"
                          className={getFieldClassName('street')}
                        />
                      </label>

                      <div className={styles.addressGrid}>
                        <label className={styles.field}>
                          <span className={styles.fieldLabel}>Дом*</span>
                          <input
                            type="text"
                            value={formState.building}
                            onChange={handleFieldChange('building')}
                            placeholder="Дом"
                            className={getFieldClassName('building')}
                          />
                        </label>

                        <label className={styles.field}>
                          <span className={styles.fieldLabel}>Кв/офис</span>
                          <input
                            type="text"
                            value={formState.apartment}
                            onChange={handleFieldChange('apartment')}
                            placeholder="Кв/офис"
                            className={getFieldClassName('apartment')}
                          />
                        </label>

                        <label className={styles.field}>
                          <span className={styles.fieldLabel}>Подъезд</span>
                          <input
                            type="text"
                            value={formState.entrance}
                            onChange={handleFieldChange('entrance')}
                            placeholder="Подъезд"
                            className={getFieldClassName('entrance')}
                          />
                        </label>
                      </div>

                      <div className={styles.deliveryScheduleGrid}>
                        <label className={styles.field}>
                          <span className={styles.fieldLabel}>День доставки*</span>
                          <input
                            type="date"
                            value={formState.deliveryDate}
                            onChange={handleFieldChange('deliveryDate')}
                            min={new Date().toISOString().split('T')[0]}
                            className={`${getFieldClassName('deliveryDate')} ${styles.dateField}`}
                          />
                        </label>

                        <label className={styles.field}>
                          <span className={styles.fieldLabel}>Время доставки*</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={formState.deliveryTime}
                            onChange={handleFieldChange('deliveryTime')}
                            placeholder="--:--"
                            className={getFieldClassName('deliveryTime')}
                          />
                        </label>
                      </div>
                    </div>
                  ) : null}

                  <p className={styles.deliveryPrice}>
                    Стоимость доставки {formatPrice(deliveryPrice)}
                  </p>
                </div>

                <div className={styles.formGroup}>
                  <h3 className={styles.groupTitle}>Оплата</h3>

                  <div className={styles.radioGroup}>
                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="sbp"
                        checked={formState.paymentMethod === 'sbp'}
                        onChange={handlePaymentMethodChange}
                      />
                      <span>СБП</span>
                    </label>

                    <label className={styles.radioLabel}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={formState.paymentMethod === 'cash'}
                        onChange={handlePaymentMethodChange}
                      />
                      <span>Наличными</span>
                    </label>
                  </div>
                </div>

                {submitAttempted && hasErrors ? (
                  <p className={styles.validationMessage}>
                    Заполните все обязательные поля, отмеченные звёздочкой.
                  </p>
                ) : null}

                <div className={styles.summaryBlock}>
                  <div className={styles.summaryHeader}>
                    <h2 className={styles.summaryTitle}>Общая сумма заказа</h2>
                    <span className={styles.summaryValue}>
                      {formatPrice(totalOrderPrice)}
                    </span>
                  </div>

                  <div className={styles.summaryLines}>
                    <p>Скидка: {formatPrice(discount)}</p>
                    <p>Доставка: {formatPrice(deliveryPrice)}</p>
                  </div>

                  <button
                    type="submit"
                    className={styles.payButton}
                    disabled={!items.length}
                  >
                    К оплате
                  </button>
                </div>
              </form>

              <aside className={styles.orderColumn}>
                <h2 className={styles.sectionTitle}>Ваш заказ:</h2>

                <div className={styles.orderList}>
                  {items.length ? (
                    items.map((item) => (
                      <article key={item.id} className={styles.orderItem}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className={styles.orderItemImage}
                        />

                        <div className={styles.orderItemBody}>
                          <div className={styles.orderItemTop}>
                            <h3 className={styles.orderItemTitle}>{item.title}</h3>
                            <span className={styles.orderItemPrice}>
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>

                          <div className={styles.orderItemControls}>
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
                    ))
                  ) : (
                    <p className={styles.emptyCartText}>
                      Корзина пуста. Добавьте товары, чтобы оформить заказ.
                    </p>
                  )}
                </div>

                <div className={styles.orderTotals}>
                  <p className={styles.orderTotalLine}>
                    <span>Предварительный итог:</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </p>
                  <p className={styles.orderTotalNote}>
                    Предварительный итог не включает доставку и скидки.
                  </p>
                </div>
              </aside>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default CheckoutPage
