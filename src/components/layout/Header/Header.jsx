import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../../hooks/useCart'
import logoIcon from '../../../assets/icons/header.png'
import phoneIcon from '../../../assets/icons/Vector.png'
import basketIcon from '../../../assets/icons/basket.png'
import CartDrawer from '../../cart/CartDrawer'
import styles from './Header.module.css'

const navItems = [
  { label: 'Каталог', to: '/catalog' },
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' },
  { label: 'FAQ', to: '/faq' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isCartOpen, totalItems, toggleCart } = useCart()

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/home" aria-label="Flower Lover">
          <img src={logoIcon} alt="Flower Lover logo" />
        </Link>

        <nav className={styles.desktopNav} aria-label="Основная навигация">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to} className={styles.navLink}>
              {item.label}
            </Link>
          ))}

          <button type="button" className={styles.searchButton} aria-label="Поиск">
            <span className={styles.searchIcon} />
            <span className={styles.searchText}>Поиск</span>
          </button>
        </nav>

        <div className={styles.actionsBlock}>
          <a className={styles.phoneLink} href="tel:+375291136969">
            <img src={phoneIcon} alt="" aria-hidden="true" />
            <span>+375 (29) 113-69-69</span>
          </a>

          <button
            type="button"
            className={`${styles.cartButton} ${isCartOpen ? styles.cartButtonShifted : ''}`}
            aria-label="Открыть корзину"
            onClick={toggleCart}
          >
            <img src={basketIcon} alt="" aria-hidden="true" />
            {totalItems ? <span className={styles.cartCount}>{totalItems}</span> : null}
          </button>
        </div>

        <div className={styles.mobileActions}>
          <button
            type="button"
            className={styles.mobileCartButton}
            aria-label="Открыть корзину"
            onClick={toggleCart}
          >
            <img src={basketIcon} alt="" aria-hidden="true" />
            {totalItems ? <span className={styles.cartCount}>{totalItems}</span> : null}
          </button>

          <button
            className={styles.mobileMenuButton}
            type="button"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </button>
        </div>
      </div>

      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.mobileNav} aria-label="Мобильная навигация">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={styles.mobileNavLink}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}

          <button type="button" className={styles.mobileSearchButton}>
            Поиск
          </button>

          <div className={styles.mobileContactBlock}>
            <a className={styles.mobileEmail} href="tel:+375291136969">
              +375 (29) 113-69-69
            </a>

            <p className={styles.mobileDeliveryNote}>
              Доставка 24/7 по договорённости с оператором
            </p>

            <p className={styles.mobileAddress}>ул. Тимирязева 67</p>

            <p className={styles.mobileSchedule}>
              <span>10:00 до 21:00</span>
              <span>без выходных</span>
            </p>
          </div>
        </nav>
      </div>

      <CartDrawer />
    </header>
  )
}

export default Header
