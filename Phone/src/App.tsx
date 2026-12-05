import { useState } from 'react'
import { Home as HomeIcon, LayoutGrid, ShoppingBag } from 'lucide-react'
import { CartProvider, useCart } from './shop/cart'
import { PhoneShell } from './phone/PhoneShell'
import type { Screen } from './shop/types'
import HomeScreen from './screens/home/Screen'
import CatalogScreen from './screens/catalog/Screen'
import ProductScreen from './screens/product/Screen'
import CartScreen from './screens/cart/Screen'

function Shell() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const { count } = useCart()
  const go = (next: Screen) => setScreen(next)

  const tab: 'home' | 'catalog' | 'cart' | null =
    screen.name === 'home'
      ? 'home'
      : screen.name === 'catalog'
        ? 'catalog'
        : screen.name === 'cart' || screen.name === 'checkout'
          ? 'cart'
          : null

  return (
    <div className="stage">
      <p className="stage-title">Aqua — Water Bottle Shop</p>
      <p className="stage-sub">Running inside a real iPhone 13 Pro frame · 390 × 844</p>
      <a className="stage-link" href="http://localhost:5174">See all 21 skill designs →</a>
      <PhoneShell>
        <div className="screen-scroll">
          {screen.name === 'home' && <HomeScreen go={go} />}
          {screen.name === 'catalog' && <CatalogScreen go={go} category={screen.category} />}
          {screen.name === 'product' && <ProductScreen go={go} id={screen.id} />}
          {screen.name === 'cart' && <CartScreen go={go} />}
          {screen.name === 'checkout' && <CartScreen go={go} checkout />}
        </div>
        <nav className="tabbar" aria-label="Shop sections">
          <button type="button" aria-current={tab === 'home' ? 'page' : undefined} onClick={() => go({ name: 'home' })}>
            <HomeIcon size={22} />
            Home
          </button>
          <button type="button" aria-current={tab === 'catalog' ? 'page' : undefined} onClick={() => go({ name: 'catalog' })}>
            <LayoutGrid size={22} />
            Shop
          </button>
          <button type="button" aria-current={tab === 'cart' ? 'page' : undefined} onClick={() => go({ name: 'cart' })}>
            <ShoppingBag size={22} />
            Cart
            {count > 0 ? <span className="tab-badge">{count}</span> : null}
          </button>
        </nav>
      </PhoneShell>
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Shell />
    </CartProvider>
  )
}
