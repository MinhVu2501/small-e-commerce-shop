import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { productId } = action
      const quantity = (state.items[productId] ?? 0) + 1
      return { items: { ...state.items, [productId]: quantity } }
    }
    case 'remove': {
      const { productId } = action
      const newItems = { ...state.items }
      delete newItems[productId]
      return { items: newItems }
    }
    case 'decrement': {
      const { productId } = action
      const current = state.items[productId] ?? 0
      const next = Math.max(0, current - 1)
      const newItems = { ...state.items }
      if (next === 0) delete newItems[productId]
      else newItems[productId] = next
      return { items: newItems }
    }
    case 'clear':
      return { items: {} }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: {} })

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}


