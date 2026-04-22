import { CartProvider } from './CartContext'

function AppProviders({ children }) {
  return (
    <CartProvider>
      {children}
    </CartProvider>
  )
}

export default AppProviders
