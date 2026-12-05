import { useState } from 'react'
import { Check, ShoppingBag, Star } from 'lucide-react'
import { productById, formatPrice } from '../../shop/data'
import { BottleArt } from '../../shop/BottleArt'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
  ToggleGroup,
  ToggleGroupItem,
} from './ui'
import './styles.css'

/** shadcn/ui composition: Card + Badge + ToggleGroup + Separator on
 *  semantic tokens. One primary action per view. */
const COLOR_NAMES = ['Teal', 'Black', 'Amber']

export default function Demo() {
  const p = productById('trail-750')
  const [color, setColor] = useState(0)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (added) return
    setAdded(true)
    globalThis.setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="sc-demo">
      <Card>
        <CardHeader>
          <CardTitle>{p.name}</CardTitle>
          <CardDescription>{p.tagline}</CardDescription>
          <div className="sc-badges">
            <Badge>Bestseller</Badge>
            <Badge variant="outline">Trail</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="sc-art">
            <BottleArt product={p} size={200} />
          </div>
          <div className="sc-price-row">
            <span className="sc-price">{formatPrice(p.price)}</span>
            {p.compareAt ? <s className="sc-price-was">{formatPrice(p.compareAt)}</s> : null}
            <span className="sc-rating">
              <Star size={14} fill="currentColor" aria-hidden="true" /> 4.9 · 2,314
            </span>
          </div>
          <p className="sc-blurb">{p.blurb}</p>
          <div className="sc-field">
            <span className="sc-label" id="sc-color-label">
              Color — {COLOR_NAMES[color]}
            </span>
            <ToggleGroup aria-labelledby="sc-color-label">
              {p.colors.map((c, i) => (
                <ToggleGroupItem
                  key={c}
                  pressed={color === i}
                  onClick={() => setColor(i)}
                  aria-label={COLOR_NAMES[i]}
                >
                  <span className="sc-swatch" style={{ background: c }} aria-hidden="true" />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </CardContent>
        <Separator />
        <CardFooter>
          <Button className="sc-add" onClick={handleAdd}>
            {added ? (
              <>
                <Check data-icon="inline-start" aria-hidden="true" /> Added to cart
              </>
            ) : (
              <>
                <ShoppingBag data-icon="inline-start" aria-hidden="true" />
                Add to cart — {formatPrice(p.price)}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
      <p className="sc-note">Free shipping over $50 · 30-day returns</p>
    </div>
  )
}
