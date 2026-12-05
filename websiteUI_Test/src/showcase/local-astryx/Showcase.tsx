import { useState } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Badge } from '@astryxdesign/core/Badge'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Divider } from '@astryxdesign/core/Divider'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import './styles.css'

const SPECIMENS = [
  { name: 'Button', note: 'Primary, secondary and ghost variants, one label prop.', badge: 'Action' },
  { name: 'Card', note: 'One discrete item per card, with its own boundary.', badge: 'Layout' },
  { name: 'Badge', note: 'Status and category tags, never metadata like dates.', badge: 'Status' },
]

export default function Showcase() {
  const [tried, setTried] = useState(3)
  const [pressed, setPressed] = useState<string | null>(null)

  return (
    <Theme theme={neutralTheme}>
      <div className="ax">
        <div className="ax-block ax-enter">
          <HStack gap={2} vAlign="center">
            <Heading level={2}>Astryx component gallery</Heading>
            <Badge label="theme-neutral" variant="info" />
          </HStack>
          <Text type="body" color="secondary">
            Every control on this page is a real Astryx component from
            @astryxdesign/core 0.7.19, rendered inside the neutral theme.
            Astryx ships 174 accessible components and 7 themes. Buttons
            carry a text label, badges carry status, and cards hold one
            discrete item each.
          </Text>
        </div>

        <Divider />

        <div className="ax-block ax-enter" style={{ animationDelay: '80ms' }}>
          <Heading level={3}>Button variants</Heading>
          <Text type="body" color="secondary">
            Press one to see its label reported below. Primary is the single
            call to action, secondary is the default, ghost is the quiet
            option.
          </Text>
          <HStack gap={2} wrap="wrap">
            <Button label="Try the primary button" variant="primary" onClick={() => setPressed('Primary')} />
            <Button label="Try the secondary button" variant="secondary" onClick={() => setPressed('Secondary')} />
            <Button label="Try the ghost button" variant="ghost" onClick={() => setPressed('Ghost')} />
          </HStack>
          <Text type="supporting" color="secondary">
            {pressed ? `Last pressed: ${pressed}.` : 'Nothing pressed yet.'}
          </Text>
        </div>

        <Divider />

        <div className="ax-block ax-enter" style={{ animationDelay: '160ms' }}>
          <Heading level={3}>Card and Badge specimens</Heading>
          <div className="ax-grid">
            {SPECIMENS.map((specimen) => (
              <Card key={specimen.name}>
                <VStack gap={2}>
                  <HStack gap={2} vAlign="center">
                    <Heading level={3}>{specimen.name}</Heading>
                    <Badge label={specimen.badge} variant="neutral" />
                  </HStack>
                  <Text type="body" color="secondary">{specimen.note}</Text>
                </VStack>
              </Card>
            ))}
          </div>
        </div>

        <Divider />

        <div className="ax-block ax-enter" style={{ animationDelay: '240ms' }}>
          <Heading level={3}>Interactive counter</Heading>
          <Card>
            <VStack gap={4}>
              <HStack gap={2} vAlign="center">
                <Heading level={3}>Components tried</Heading>
                <Badge label={tried >= 5 ? 'Good coverage' : 'Getting started'} variant={tried >= 5 ? 'success' : 'info'} />
              </HStack>
              <Text type="body" weight="bold">
                <span className="ax-count">{tried}</span>
                {' '}of 8 components in this section
              </Text>
              <Text type="body" color="secondary">
                Button, Card, Badge, Heading, Text, VStack, HStack and
                Divider. The count moves only when a button below is pressed.
              </Text>
              <HStack gap={2} wrap="wrap">
                <Button label="+1 component tried" variant="primary" onClick={() => setTried((n) => Math.min(8, n + 1))} />
                <Button label="-1 component tried" variant="secondary" onClick={() => setTried((n) => Math.max(0, n - 1))} />
                <Button label="Reset counter" variant="ghost" onClick={() => setTried(0)} />
              </HStack>
            </VStack>
          </Card>
          <Text type="supporting" color="secondary">
            Astryx Button labels need 4.5:1 contrast in every state, and its
            focus outline needs 3:1 against the surrounding area. Those
            checks belong to the theme, so this section ships no custom
            button styling.
          </Text>
        </div>
      </div>
    </Theme>
  )
}
