import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { services } from '@/lib/services';
import eventPhoto from '@/assets/event-preview/nimes-archery-tournament.webp';

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#brands' || hash === '#licensing') document.getElementById(hash.slice(1))?.scrollIntoView?.();
  }, [hash]);

  return (
    <>
      <section className="border-b-4 border-accent bg-secondary py-12 text-secondary-foreground md:py-16">
        <div className="container mx-auto px-5">
          <h1 className="text-4xl leading-tight md:text-6xl">Archery Photography Services</h1>
          <p className="mt-4 max-w-xl text-lg text-secondary-foreground/80">
            Professional archery photography for events, brands and sponsors across Europe.
          </p>
        </div>
      </section>
      <div className="container mx-auto space-y-8 px-5 py-10 md:py-16">
        <article className="grid border-2 border-secondary md:grid-cols-2">
          <img src={eventPhoto} alt="Indoor archery targets and sponsor banners at the Nîmes Archery Tournament" width={1024} height={683} className="h-auto w-full self-center" />
          <div className="self-center p-6 md:p-10">
            <h2 className="text-3xl">{services[0].label}</h2>
            <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{services[0].description}</p>
            <Link to={services[0].path} className="btn-primary mt-5 inline-flex items-center gap-2 !px-5 text-sm">
              Explore event photography <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
        <div className="grid gap-6 md:grid-cols-2">
          <article id="brands" className="scroll-mt-24 border-t-2 border-primary bg-muted/40 p-6 md:p-8">
            <h2 className="text-2xl">{services[1].label}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{services[1].description}</p>
            <Link to="/contact/" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
              Discuss a brand enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
          <article id="licensing" className="scroll-mt-24 border-t-2 border-primary bg-muted/40 p-6 md:p-8">
            <h2 className="text-2xl">{services[2].label}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{services[2].description} Include the image link and tell me where it would appear.</p>
            <Link to="/contact/" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
              Request a photo license <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </>
  );
}
