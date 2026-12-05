import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Battery, Signal, Wifi } from 'lucide-react'

const SCREEN_W = 390

/** The iPhone 13 Pro frame with the shop rendering inside its real screen.
 *  The frame image is 941x1672; the display rect is left 12.75%, top 4.43%,
 *  width 74.39%, height 90.67%. The shop renders at a fixed 390x844 logical
 *  size and is scaled to the measured screen width. */
export function PhoneShell({ children }: { children: ReactNode }) {
  const screenRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = screenRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / SCREEN_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="phone" role="img" aria-label="iPhone 13 Pro showing the Aqua water bottle shop">
      <img className="phone-frame" src="/phone/iphone-frame.png" alt="" aria-hidden="true" />
      <div className="phone-screen" ref={screenRef}>
        <div className="phone-screen-inner" style={{ transform: `scale(${scale})` }}>
          <div className="ios-status" aria-hidden="true">
            <span>9:41</span>
            <span className="ios-icons">
              <Signal size={16} />
              <Wifi size={16} />
              <Battery size={22} />
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
