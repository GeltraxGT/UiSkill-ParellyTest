import type { ShopNav } from '../../shop/types'

export default function CatalogScreen({ go, category }: { go: ShopNav['go']; category?: string }) {
  void go
  void category
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>Shop — coming soon</h1>
      <p style={{ fontSize: 14, color: '#595959' }}>Builder 2 replaces this file.</p>
    </div>
  )
}
