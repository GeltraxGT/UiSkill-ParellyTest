import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../shop/cn'

/** shadcn/ui idiom, hand-built in-project: semantic tokens, full Card
 *  composition, Badge instead of styled spans, Separator instead of
 *  border divs, ToggleGroup for option sets, cn() for conditionals,
 *  lucide icons with data-icon and no sizing classes. Radix-free. */

export function Button({
  className,
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }) {
  return <button type="button" className={cn('sc-btn', `sc-btn-${variant}`, className)} {...props} />
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sc-card', className)} {...props} />
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sc-card-header', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn('sc-card-title', className)} {...props} />
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('sc-card-description', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sc-card-content', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('sc-card-footer', className)} {...props} />
}

export function Badge({
  className,
  variant = 'secondary',
  children,
}: {
  className?: string
  variant?: 'secondary' | 'outline'
  children: ReactNode
}) {
  return <span className={cn('sc-badge', `sc-badge-${variant}`, className)}>{children}</span>
}

export function Separator({ className }: { className?: string }) {
  return <div role="separator" aria-orientation="horizontal" className={cn('sc-separator', className)} />
}

export function ToggleGroup({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" className={cn('sc-toggle-group', className)} {...props} />
}

export function ToggleGroupItem({
  className,
  pressed,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-state={pressed ? 'on' : 'off'}
      className={cn('sc-toggle-item', pressed && 'sc-toggle-item-on', className)}
      {...props}
    />
  )
}
