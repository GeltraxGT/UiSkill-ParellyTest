import type { ShopNav } from '../../shop/types'

export default function CartScreen({ go, checkout }: { go: ShopNav['go']; checkout?: boolean }) {
  void go
  void checkout
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>{checkout ? 'Checkout' : 'Cart'} — coming soon</h1>
      <p style={{ fontSize: 14, color: '#595959' }}>Builder 4 replaces this file.</p>
    </div>
  )
}
