import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import EventCarousel from '@/components/services/EventCarousel';
import field from '@/assets/event-preview/field-archery.webp';
import worldRain from '@/assets/event-preview/yankton-1404.webp';
import worldTeam from '@/assets/event-preview/yankton-4400.webp';
import worldPodium from '@/assets/event-preview/yankton-5142.webp';
import jvdBanner from '@/assets/event-preview/jvd-open-5233.webp';
import jvdArrows from '@/assets/event-preview/jvd-open-6110.webp';
import jvdGroup from '@/assets/event-preview/jvd-open-9027-2.webp';
import jvdTeamSelfie from '@/assets/event-preview/jvd-open-team-selfie.webp';
import gtArrowCheck from '@/assets/event-preview/gt-open-4242.webp';
import gtIndoorWorldSeries from '@/assets/event-preview/gt-open-4701.webp';
import gtScore from '@/assets/event-preview/gt-open-3165.webp';
import indoor from '@/assets/event-preview/gt-open.webp';
import sintOedenrode from '@/assets/event-preview/5-nations-3161.webp';
import wuustwezel from '@/assets/event-preview/5-nations-9240.webp';
import vertus from '@/assets/event-preview/5-nations-1794.webp';

type TournamentPhoto = { src: string; alt: string; position?: string; ratio?: number };

const tournaments: { title: string; copy: string; photos: TournamentPhoto[]; layout: 'portraits' | 'landscapes' | 'mixed' }[] = [
  {
    title: '2026 World Archery Field Championships',
    layout: 'mixed',
    copy: 'I covered the world championships in Yankton, South Dakota, where archers shot a course with targets set at different distances.',
    photos: [
      { src: worldRain, alt: 'An archer releasing an arrow in the rain at the World Field Championships in Yankton', ratio: 2 / 3 },
      { src: worldTeam, alt: 'A United States archer at full draw beside teammates and a judge on the Yankton shooting platform', ratio: 1024 / 683 },
      { src: worldPodium, alt: 'Three medalists pose with eagle mascots at the World Field Championships in Yankton', ratio: 1024 / 780 },
    ],
  },
  {
    title: 'JVD Open 2026',
    layout: 'mixed',
    copy: 'After covering this indoor tournament in Eindhoven independently, I photographed it for the organizers for the first time in 2026.',
    photos: [
      { src: jvdBanner, alt: 'A Where Legends Are Born banner hanging inside the JVD Open venue', ratio: 3 / 2 },
      { src: jvdArrows, alt: 'Close-up of arrow nocks and vanes against blue lighting at the JVD Open', ratio: 2 / 3 },
      { src: jvdGroup, alt: 'Archers posing together with JVD Open 900 awards', ratio: 1728 / 1232 },
    ],
  },
  {
    title: 'GT Open 2026',
    layout: 'portraits',
    copy: 'The GT Open invited me back for a second year to photograph its international indoor tournament in Luxembourg.',
    photos: [
      { src: gtArrowCheck, alt: 'An official checking arrows at an indoor target at the GT Open' },
      { src: gtIndoorWorldSeries, alt: 'Black-and-white photo of an archer beneath the Indoor World Series sign' },
      { src: gtScore, alt: 'An archer holds a target face and a score of 592 at the GT Open' },
    ],
  },
  {
    title: '5 Nations Field Series',
    layout: 'landscapes',
    copy: 'For the past three years, I’ve travelled to every 5 Nations Field Series event and worked with the organizers to promote the series on social media and elsewhere online. I share photos and run a POV livestream from the course.',
    photos: [
      { src: sintOedenrode, alt: 'A field archery target between rows of trees in Sint-Oedenrode' },
      { src: wuustwezel, alt: 'A compound archer aims at a target between the trees in Wuustwezel', position: '50% 56%' },
      { src: vertus, alt: 'Three people talking beside the field course in Vertus, with a trophy held between them' },
    ],
  },
];

export default function EventPhotography() {
  return (
    <>
      <EventCarousel />
      <section className="border-y border-secondary/15 bg-muted/40 py-12 md:py-20" aria-labelledby="event-coverage">
        <div className="container mx-auto px-5">
          <h2 id="event-coverage" className="section-heading mb-8 md:mb-10">How IOA Media works with event organizers</h2>
          <div className="grid gap-10 md:gap-14">
            <article className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <img src={field} alt="Archery targets at the edge of a field of wildflowers" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <div>
                <h3 className="text-2xl">Before the event</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-black">
                  My first step is to talk to the organizers about what makes their tournament different and what they want photographed. We go through the schedule together and decide which moments to prioritize.
                </p>
              </div>
            </article>

            <article className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <img src={indoor} alt="Event and sponsor boards behind an archer at the GT Open" loading="lazy" decoding="async" className="aspect-video w-full object-cover object-[50%_31%] md:col-start-2 md:row-start-1" />
              <div className="md:col-start-1 md:row-start-1">
                <h3 className="text-2xl">During the event</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-black">
                  In each category, I photograph the top-ranked archers and look for special moments during the competition. Around the venue, I also photograph volunteers and judges at work and get clear shots of sponsor boards.
                </p>
              </div>
            </article>

            <article className="grid items-center gap-5 md:grid-cols-2 md:gap-10">
              <img src={jvdTeamSelfie} alt="The JVD Open crew posing for a group selfie on the competition floor" width={1024} height={683} loading="lazy" decoding="async" className="h-auto w-full" />
              <div>
                <h3 className="text-2xl">Collab with Social Media</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-black">
                  When someone is covering the event on social media, I work with them to get the shots they need. I send those photos as soon as I can so they can post during the event.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-5 py-12 md:py-20" aria-labelledby="recent-events">
        <h2 id="recent-events" className="section-heading mb-8 md:mb-12">Tournament coverage</h2>
        <div className="space-y-12 md:space-y-16">
          {tournaments.map(({ title, copy, photos, layout }) => (
            <article key={title} className="border-t border-secondary/20 pt-6 md:pt-8">
              <h3 className="text-xl leading-tight sm:text-2xl">{title}</h3>
              <p className="mb-5 mt-2 max-w-3xl leading-relaxed text-black">{copy}</p>
              <div className={layout === 'mixed' ? 'grid gap-3 md:flex' : 'grid gap-3 sm:grid-cols-3'}>
                {photos.map((photo) => {
                  const placement = photo.ratio
                    ? (photo.ratio < 1 ? 'w-2/3 justify-self-center md:w-auto' : '')
                    : layout === 'landscapes' ? 'aspect-[3/2]' : 'aspect-[2/3]';
                  return (
                    <div
                      key={photo.src}
                      className={`relative min-h-0 min-w-0 overflow-hidden bg-muted ${placement}`}
                      style={photo.ratio ? { aspectRatio: photo.ratio, flex: `${photo.ratio} 1 0%` } : undefined}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: photo.position }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
        <Link to="/albums/" className="mt-7 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
          Browse tournament albums <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="container mx-auto px-5 pb-12 md:pb-20" aria-labelledby="plan-event">
        <div className="relative isolate overflow-hidden border-l-4 border-[#94fc00] bg-[#3b3bff] px-6 py-10 sm:px-10 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 bg-[#161460]/25 [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]" />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 id="plan-event" className="text-3xl leading-tight text-[#f2f2f9] md:text-5xl">Let’s work together</h2>
            <Link to="/contact/" className="inline-flex items-center gap-2 bg-[#e0ff05] px-6 py-4 font-heading font-black uppercase tracking-wide text-[#161460] transition-colors hover:bg-[#94fc00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2f2f9]">
              Discuss event coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
