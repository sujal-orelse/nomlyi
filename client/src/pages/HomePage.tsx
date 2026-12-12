import { EventsMonth } from '../components/home/EventsMonth';
import { FounderNote } from '../components/home/FounderNote';
import { Hero } from '../components/home/Hero';
import { ManifestoReveal } from '../components/home/ManifestoReveal';
import { NomiPreview } from '../components/home/NomiPreview';
import { OneDial } from '../components/home/OneDial';
import { Pillars } from '../components/home/Pillars';
import { PlacesStack } from '../components/home/PlacesStack';
import { StatsBand } from '../components/home/StatsBand';
import { SunsetDayScroll } from '../components/home/SunsetDayScroll';
import { TeamsBand } from '../components/home/TeamsBand';
import { TimeScrubber } from '../components/home/TimeScrubber';
import { VoicesBand } from '../components/home/VoicesBand';

export function HomePage() {
  return (
    <div className="nomlyi-home">
      <Hero />
      <ManifestoReveal />
      <Pillars />
      <PlacesStack />
      <TimeScrubber />
      <SunsetDayScroll />
      <NomiPreview />
      <OneDial />
      <StatsBand />
      <EventsMonth />
      <TeamsBand />
      <VoicesBand />
      <FounderNote />
    </div>
  );
}
