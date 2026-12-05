import './styles.css'
import { AddToCartButton } from './components/AddToCartButton'
import { StepCountWidget } from './components/StepCountWidget'
import { SpinLoader } from './components/SpinLoader'

export default function Showcase() {
  return (
    <div className="osu">
      <p className="osu-intro">
        OpenSourceUI is a copy-paste library. There is no package to install.
        Each component below was copied verbatim from the catalog, with only
        its <code>@/lib/cn</code> import repointed to a local copy.
      </p>

      <div className="osu-block osu-enter" style={{ animationDelay: '0ms' }}>
        <h3>Add to cart button</h3>
        <p className="osu-body">
          Press it. The key sinks while adding, then settles into an emerald
          added state before resetting. The icon morphs bag, spinner, check
          in one fixed slot.
        </p>
        <div className="osu-demo">
          <AddToCartButton />
        </div>
        <p className="osu-source">
          Slug <code>add-to-cart-button</code> —{' '}
          <code>components/buttons/add-to-cart-button.tsx</code>
        </p>
      </div>

      <div className="osu-block osu-enter" style={{ animationDelay: '80ms' }}>
        <h3>Step count widget</h3>
        <p className="osu-body">
          An editorial stat card. Typography carries it. No progress bar, no
          icon, goal and percentage in a quiet footer row.
        </p>
        <div className="osu-demo">
          <StepCountWidget />
        </div>
        <p className="osu-source">
          Slug <code>step-count</code> —{' '}
          <code>components/widgets/step-count-widget.tsx</code>
        </p>
      </div>

      <div className="osu-block osu-enter" style={{ animationDelay: '160ms' }}>
        <h3>Spin loader</h3>
        <p className="osu-body">
          A minimal loader on a lucide icon. Three sizes, one prop each.
          It announces itself as a live status region.
        </p>
        <div className="osu-demo osu-loader-row">
          <span className="osu-loader-item">
            <SpinLoader size="sm" label="Loading small" />
            <span>sm</span>
          </span>
          <span className="osu-loader-item">
            <SpinLoader size="md" label="Loading medium" />
            <span>md</span>
          </span>
          <span className="osu-loader-item">
            <SpinLoader size="lg" label="Loading large" />
            <span>lg</span>
          </span>
        </div>
        <p className="osu-source">
          Slug <code>spin-loader</code> —{' '}
          <code>components/loaders/spin-loader.tsx</code>
        </p>
      </div>

      <p className="osu-source">
        Shared helper copied with them: <code>lib/cn.ts</code> (clsx plus
        tailwind-merge). Source repo{' '}
        <code>~/workspace/ui-skills/opensourceui/</code> was read only.
      </p>
    </div>
  )
}
