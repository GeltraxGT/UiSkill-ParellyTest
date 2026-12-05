import type { ShopNav } from '../../shop/types'

export default function HomeScreen({ go }: { go: ShopNav['go'] }) {
  void go
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>Home — coming soon</h1>
      <p style={{ fontSize: 14, color: '#595959' }}>Builder 1 replaces this file.</p>
    </div>
  )
}
