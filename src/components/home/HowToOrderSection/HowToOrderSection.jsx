import flowerImage from '../../../assets/images/HomePage/how-to-order-flower.png'
import styles from './HowToOrderSection.module.css'

const leftSteps = [
  {
    number: '1 шаг',
    text: 'Выберите какие цветы или подарки вы хотите купить',
  },
  {
    number: '2 шаг',
    text: 'Оформите заказ, и мы отправим вам подтверждение на электронную почту, а так же менеджер свяжется с вами по телефону или в WhatsApp',
  },
  {
    number: '3 шаг',
    text: 'Наши флористы бережно подойдут к созданию букета цветов в самом начале дня или накануне',
  },
]

const rightSteps = [
  {
    number: '4 шаг',
    text: 'Один из наших курьеров или партнёров доставит ваш заказ по указанному адресу. Мы отправим вам сообщение в WhatsApp как только заказ будет доставлен',
  },
  {
    number: '5 шаг',
    text: 'Наслаждайтесь цветами, если вы заказали их для дома или любовью, которой поделились, если вы заказали для друга',
  },
]

function HowToOrderSection() {
  return (
    <section className={styles.howToOrderSection}>
      <div className={styles.container}>
        <img
          className={styles.flowerImage}
          src={flowerImage}
          alt=""
          aria-hidden="true"
        />

        <div className={styles.glowLeft} aria-hidden="true" />
        <div className={styles.glowBottom} aria-hidden="true" />

        <div className={styles.content}>
          <div className={styles.headingBlock}>
            <h2 className={styles.title}>
              <span>Как сделать</span>
              <span>заказ</span>
            </h2>
          </div>

          <div className={styles.stepsBlock}>
            <div className={styles.accentLine} />

            <div className={styles.stepsColumns}>
              <div className={styles.stepsColumn}>
                {leftSteps.map((step) => (
                  <article key={step.number} className={styles.stepCard}>
                    <h3 className={styles.stepNumber}>{step.number}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </article>
                ))}
              </div>

              <div className={styles.stepsColumn}>
                {rightSteps.map((step) => (
                  <article key={step.number} className={styles.stepCard}>
                    <h3 className={styles.stepNumber}>{step.number}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.rightVerticalLine} aria-hidden="true" />
          </div>

          <div className={styles.signature} aria-hidden="true">
            lover
            <br />
            flower
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowToOrderSection