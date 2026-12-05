import { type ReactNode } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '../../shop/cn'

/** PanelUI web language, hand-built in the demo folder because panelui-web
 *  is not installed in this project. Colour is a role, never a value.
 *  Parts follow the documented PanelUI web API: Button variant/loading,
 *  Card compound parts, Kpi compound parts, Badge colour + dot. */

/* ---- Button: default is the one action a view is for. ---- */
export function PanelButton({
  children,
  variant = 'default',
  color = 'primary',
  loading = false,
  added = false,
  className,
  ...props
}: {
  children: ReactNode
  variant?: 'default' | 'outline'
  color?: 'primary' | 'success'
  loading?: boolean
  added?: boolean
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      disabled={loading}
      className={cn('pnl-button', `pnl-button--${variant}`, `pnl-button--${color}`, className)}
      {...props}
    >
      <span className="pnl-button-icon" aria-hidden>
        {loading ? (
          <Loader2 size={16} strokeWidth={2.5} className="pnl-spin" />
        ) : added ? (
          <Check size={16} strokeWidth={2.5} />
        ) : null}
      </span>
      <span>{loading ? 'Adding…' : added ? 'Added to cart' : children}</span>
    </button>
  )
}

/* ---- Badge: a short label for a state, tinted in its theme colour,
 *  with a dot for a state that is still changing. ---- */
export function PanelBadge({
  color = 'success',
  children,
}: {
  color?: 'success' | 'info' | 'warning' | 'destructive'
  children: ReactNode
}) {
  return (
    <span className={cn('pnl-badge', `pnl-badge--${color}`)}>
      <span className="pnl-badge-dot" aria-hidden />
      {children}
    </span>
  )
}

/* ---- Card: a bordered surface with header, body and footer. The padding
 *  lives on the parts, not on the card. ---- */
function CardRoot({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('pnl-card', className)}>{children}</div>
}
function CardHeader({ children }: { children: ReactNode }) {
  return <div className="pnl-card-header">{children}</div>
}
function CardTitle({ children }: { children: ReactNode }) {
  return <h2 className="pnl-card-title">{children}</h2>
}
function CardDescription({ children }: { children: ReactNode }) {
  return <p className="pnl-card-desc">{children}</p>
}
function CardAction({ children }: { children: ReactNode }) {
  return <div className="pnl-card-action">{children}</div>
}
function CardContent({ children }: { children: ReactNode }) {
  return <div className="pnl-card-content">{children}</div>
}
function CardFooter({ children }: { children: ReactNode }) {
  return <div className="pnl-card-footer">{children}</div>
}
export const PanelCard = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Action: CardAction,
  Content: CardContent,
  Footer: CardFooter,
})

/* ---- Kpi: one number and what it is doing. The number comes first. ---- */
function KpiRoot({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('pnl-kpi', className)}>{children}</div>
}
function KpiTitle({ children }: { children: ReactNode }) {
  return <p className="pnl-kpi-title">{children}</p>
}
function KpiValue({ children }: { children: ReactNode }) {
  return <p className="pnl-kpi-value">{children}</p>
}
function KpiTrend({ value, caption }: { value: number; caption: string }) {
  const good = value <= 0
  return (
    <p className={cn('pnl-kpi-trend', good ? 'pnl-kpi-trend--good' : 'pnl-kpi-trend--bad')}>
      {value > 0 ? '↑' : '↓'} {Math.abs(value)}% <span>{caption}</span>
    </p>
  )
}
export const PanelKpi = Object.assign(KpiRoot, {
  Title: KpiTitle,
  Value: KpiValue,
  Trend: KpiTrend,
})
