import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Battery, Signal, Wifi } from 'lucide-react'

const SCREEN_W = 390

/** A scaled-down iPhone 13 Pro for the gallery grid. Same frame math as
 *  the Phone project: the display rect is left 12.75%, top 4.43%,
 *  width 74.39%, height 90.67% of the 941x1672 frame. The demo renders at a
 *  fixed 390x844 logical size and is scaled to the measured screen width. */
export function GalleryPhone({ children, label }: { children: ReactNode; label: string }) {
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
    <div className="gphone" role="group" aria-label={label}>
      <img className="phone-frame" src="/phone/iphone-frame.png" alt="" aria-hidden="true" />
      <div className="phone-screen" ref={screenRef}>
        <div className="phone-screen-inner" style={{ transform: `scale(${scale})` }}>
          {/* Punch-hole camera, re-drawn on top of the screen so it is not
              hidden behind the demos. Measured from the frame PNG: the real
              lens is a ~30px circle centred at image (367, 100), which maps
              to logical (138, 14.5) inside the 390x844 screen. It is NOT
              centred: the lens sits left of the speaker slot. */}
          <div className="phone-camera" aria-hidden="true" />
          <div className="ios-status" aria-hidden="true">
            <span>9:41</span>
            <span className="ios-icons">
              <Signal size={16} />
              <Wifi size={16} />
              <Battery size={22} />
            </span>
          </div>
          <div className="screen-scroll">{children}</div>
        </div>
      </div>
    </div>
  )
}
