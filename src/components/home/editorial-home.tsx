import { IntroOverlay } from "@/components/site/intro-overlay";
import { CinematicHero } from "@/components/site/cinematic-hero";
import { PhilosophyChapter } from "@/components/home/philosophy-chapter";
import { ServicesChapter } from "@/components/home/services-chapter";
import { ArtistsChapter } from "@/components/home/artists-chapter";
import { ExperienceChapter } from "@/components/home/experience-chapter";
import { InvitationChapter } from "@/components/home/invitation-chapter";

/**
 * Homepage — cinematic intro, four-scene scroll hero, then five editorial
 * chapters: philosophy, signature services, the artists, the experience and
 * the final invitation.
 */
export default function EditorialHome() {
  return (
    <>
      <IntroOverlay />
      <CinematicHero />
      <PhilosophyChapter />
      <ServicesChapter />
      <ArtistsChapter />
      <ExperienceChapter />
      <InvitationChapter />
    </>
  );
}
