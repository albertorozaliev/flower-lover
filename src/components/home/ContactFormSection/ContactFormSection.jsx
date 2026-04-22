import styles from './ContactFormSection.module.css'
import leavesImage from '../../../assets/images/HomePage/contact-leaves.png'

function ContactFormSection() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.backgroundGlowPink} aria-hidden="true" />
      <div className={styles.backgroundGlowMint} aria-hidden="true" />

      <div className={styles.container}>
        <img
          className={styles.leavesImage}
          src={leavesImage}
          alt=""
          aria-hidden="true"
        />

        <div className={styles.leftColumn}>
          <h2 className={styles.title}>
            <span>Остались</span>
            <span>вопросы?</span>
          </h2>
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.topLine} />

          <p className={styles.description}>
            Отправьте ваш вопрос, заказ, предложение или жалобу через форму
            обратной связи, и наш специалист свяжется с вами в течение 15 минут.
          </p>

          <form className={styles.form}>
            <input
              className={styles.input}
              type="text"
              name="name"
              placeholder="Ваше имя"
            />

            <input
              className={styles.input}
              type="tel"
              name="phone"
              placeholder="+7 (977) 777-77-77"
            />

            <textarea
              className={`${styles.input} ${styles.textarea}`}
              name="message"
              placeholder="Ваш комментарий"
            />

            <button className={styles.button} type="submit">
              Отправить
            </button>

            <p className={styles.policyText}>
              Нажимая на кнопку «Отправить», я даю своё согласие на обработку
              персональных данных, в соответствии с{' '}
              <a href="/privacy-policy">Политикой конфиденциальности</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactFormSection