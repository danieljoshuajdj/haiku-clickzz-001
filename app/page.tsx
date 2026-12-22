import { CelebrantSection } from '@/components/invitation/celebrant-section'
import { ClosingSection } from '@/components/invitation/closing-section'
import { DateSection } from '@/components/invitation/date-section'
import { Hero } from '@/components/invitation/hero'
import { ReceptionSection } from '@/components/invitation/reception-section'
import { ScriptureSection } from '@/components/invitation/scripture-section'
import { VenueSection } from '@/components/invitation/venue-section'

export default function Page() {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <main id="content">
        <Hero />
        <ScriptureSection />
        <CelebrantSection />
        <DateSection />
        <VenueSection />
        <ReceptionSection />
        <ClosingSection />
      </main>
    </div>
  )
}
