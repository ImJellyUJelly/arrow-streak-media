import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import jvdGroup from '@/assets/event-preview/jvd-open-9027-2.webp';
import amersfoort from '@/assets/event-preview/veld-amersfoort-5463.webp';
import walferdange from '@/assets/event-preview/walferdange-4763.webp';
import esch from '@/assets/event-preview/esch-8663.webp';
import jvdArcher from '@/assets/event-preview/jvd-open-5327.webp';
import gtOpen from '@/assets/event-preview/gt-open-3355.webp';

const photos = [
  { src: jvdGroup, alt: 'Archers posing with their 900 awards at the JVD Open', position: '50% 49%' },
  { src: amersfoort, alt: 'Field archery target framed by trees and bows in Amersfoort', position: '51% 47%' },
  { src: walferdange, alt: 'Target 13 marker with two archers in the background in Walferdange', position: '58% 65%' },
  { src: esch, alt: 'Two archers shooting on a rocky slope in Esch-sur-Alzette, seen from above', position: '38% 42%' },
  { src: jvdArcher, alt: 'Backlit archer seen from behind at the JVD Open', position: '60% 44%' },
  { src: gtOpen, alt: 'Compound archer at full draw on the GT Open shooting line', position: '44% 42%' },
];

export default function EventCarousel() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setSelected((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate bg-secondary text-secondary-foreground">
      <div className="relative h-[clamp(29rem,72svh,48rem)]">
        {photos.map((photo, index) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={selected !== index}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding={index === 0 ? 'sync' : 'async'}
            style={{ objectPosition: photo.position }}
            className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-700 ${selected === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary via-secondary/75 to-secondary/30 sm:bg-gradient-to-r sm:via-secondary/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-20 sm:bottom-24">
        <div className="container mx-auto px-5">
          <h1 className="max-w-4xl font-heading text-[clamp(2rem,8vw,3rem)] font-black uppercase leading-[0.9] tracking-wider md:text-7xl lg:text-8xl">
            <span className="text-secondary-foreground">Archery Event</span>
            <br />
            <span className="text-accent">Photography</span>
          </h1>
          <p className="mt-5 max-w-lg font-body text-base leading-relaxed text-secondary-foreground/90 md:text-xl">
            Tournament photography for clubs, federations and event organizers across Europe.
          </p>
          <Link to="/contact/" className="btn-primary pointer-events-auto mt-5 inline-flex items-center gap-2 !px-5 text-sm sm:!px-8">
            Discuss event coverage <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
