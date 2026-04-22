import { createContext, useEffect, useMemo, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const CART_STORAGE_KEY = 'flower-lover-cart'

export const CartContext = createContext(null)

function normalizeQuantity(quantity) {
  return Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []),
  )
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    saveToStorage(CART_STORAGE_KEY, items)
  }, [items])

  useEffect(() => {
    if (!isCartOpen) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isCartOpen])

  const addItem = (product, quantity = 1) => {
    const normalizedQuantity = normalizeQuantity(quantity)

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + normalizedQuantity }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images?.[0] ?? product.image ?? '',
          quantity: normalizedQuantity,
        },
      ]
    })
  }

  const updateQuantity = (productId, quantity) => {
    const normalizedQuantity = Math.floor(quantity)

    if (normalizedQuantity <= 0) {
      setItems((currentItems) =>
        currentItems.filter((item) => item.id !== productId),
      )
      return
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: normalizedQuantity }
          : item,
      ),
    )
  }

  const incrementItem = (productId) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  const decrementItem = (productId) => {
    setItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item]
        }

        if (item.quantity <= 1) {
          return []
        }

        return [{ ...item, quantity: item.quantity - 1 }]
      }),
    )
  }

  const removeItem = (productId) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const openCart = () => setIsCartOpen(true)
  const closeCart = () => setIsCartOpen(false)
  const toggleCart = () => setIsCartOpen((currentValue) => !currentValue)

  const value = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    )

    return {
      items,
      isCartOpen,
      totalItems,
      totalPrice,
      addItem,
      updateQuantity,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    }
  }, [isCartOpen, items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
