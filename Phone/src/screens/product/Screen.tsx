import type { ShopNav } from '../../shop/types'

export default function ProductScreen({ go, id }: { go: ShopNav['go']; id: string }) {
  void go
  void id
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>Product — coming soon</h1>
      <p style={{ fontSize: 14, color: '#595959' }}>Builder 3 replaces this file.</p>
    </div>
  )
}
