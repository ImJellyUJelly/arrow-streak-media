import { ExternalLink, Image, ArrowRight } from 'lucide-react';
import DiagonalCard from '@/components/DiagonalCard';
import ImageWithFallback from '@/components/ImageWithFallback';
import warMuseumOverloon from '@/assets/albumCoverOorlogsmuzeum.jpg';
import wuustwezel from '@/assets/albumCoverWuustwezel.jpg';
import vertus from '@/assets/albumCoverVertus.jpg';
import trier from '@/assets/albumCoverTrier.jpg';
import albumCoverBergenOpZoom from '@/assets/albumCoverBergenOpZoom.jpg';
import amersfoort from '@/assets/albumCoverAmersfoort.jpg';
import sintOedenrode from '@/assets/albumCoverSintOedenrode.jpg';
import eschSurAlzette from '@/assets/albumCoverEschSurAlzette.jpg';
import wcFieldYankton from '@/assets/albumCoverWcFieldYankton2026.jpg';
import gtOpen from '@/assets/albumCoverGtOpen2026.jpg';

const albums = [
  { title: 'GT Open 2026', date: '20-22 November 2026', image: gtOpen, photos: 467, url: 'https://insideoutarcherymedia.pixieset.com/gtopenfriday2026/' },
  { title: 'WC Field Yankton', date: '21-27 September 2026', image: wcFieldYankton, photos: 435, url: 'https://flic.kr/ps/42DaCt' },
  { title: '5 Nations: Esch-sur-Alzette', date: '29-30 August 2026', image: eschSurAlzette, photos: 372, url: 'https://flic.kr/s/aHBqjD3Bdx' },
  { title: '5 Nations: Sint-Oedenrode', date: '11-12 July 2026', image: sintOedenrode, photos: 250, url: 'https://flic.kr/s/aHBqjCZ1p8' },
  { title: 'Field Amersfoort', date: '20-21 June 2026', image: amersfoort, photos: 69, url: 'https://flic.kr/s/aHBqjCXUr8' },
  { title: '5 Nations: Trier', date: '23-24 May 2026', image: trier, photos: 357, url: 'https://flic.kr/s/aHBqjCUVmq' },
  { title: '5 Nations: Vertus', date: '9-10 May 2026', image: vertus, photos: 369, url: 'https://flic.kr/s/aHBqjCTrHm' },
  { title: '5 Nations: Wuustwezel', date: '11-12 April 2026', image: wuustwezel, photos: 300, url: 'https://flic.kr/s/aHBqjCQGpc' },
  { title: 'Field War Museum Overloon', date: '4-5 April 2026', photos: 298, image: warMuseumOverloon, url: 'https://flickr.com/photos/198763833@N05/albums/72177720332895350' },
  { title: 'Field Bergen op Zoom', date: '14-15 March 2026', photos: 226, image: albumCoverBergenOpZoom, url: 'https://flic.kr/s/aHBqjCNaR6' },
];
 
const Albums = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-secondary py-16 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-accent" style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)' }} />
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-accent rotate-45" />
            <span className="font-heading font-bold text-xs uppercase tracking-widest text-secondary-foreground/60">Gallery</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-wider text-secondary-foreground">Albums</h1>
          <p className="text-secondary-foreground/60 mt-3 max-w-xl">Browse tournament photo albums. Photos hosted on Pixieset and Flickr for easy viewing and downloading.</p>
        </div>
      </section>

      {/* Album Hosting Banner */}
      <section className="bg-primary py-4">
        <div className="container mx-auto px-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="12" r="5" /><circle cx="17" cy="12" r="5" /></svg>
            <span className="font-heading font-bold text-sm uppercase tracking-wider text-primary-foreground">Albums hosted on Pixieset and Flickr</span>
          </div>
          <a href="https://flickr.com/photos/198763833@N05/albums/" target="_blank" rel="noopener noreferrer" className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-2">
            Visit Flickr Profile <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Albums Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album, i) => (
              <a key={i} href={album.url} target="_blank" rel="noopener noreferrer" className="group block">
                <DiagonalCard accentColor={i % 2 === 0 ? 'accent' : 'highlight'}>
                  <div className="relative overflow-hidden">
                    <ImageWithFallback src={album.image} alt={album.title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" width={800} height={600} />
                    <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    {album.photos ? (
                      <div className="absolute bottom-3 left-3 badge bg-accent text-accent-foreground">
                        <Image className="w-3 h-3 mr-1" /> {album.photos} Photos
                      </div>
                    ) : null}
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-black text-lg uppercase tracking-wide text-secondary mb-1">{album.title}</h3>
                    <p className="text-muted-foreground text-sm">{album.date}</p>
                  </div>
                </DiagonalCard>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Disclaimer */}
      <section className="bg-background py-8 border-b border-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-2 h-2 bg-accent rotate-45" />
              <span className="font-heading font-bold text-xs uppercase tracking-widest text-muted-foreground">Usage Policy</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              All tournament photos are available for <strong className="text-accent font-semibold">free personal use</strong>, perfect for sharing memories with fellow archers or creating personal keepsakes.
              For commercial applications, promotional use, or any professional projects, we kindly ask you to <a href="/contact" className="text-accent hover:text-accent/80 font-medium underline">reach out to us</a> for licensing options.
              Let's collaborate to showcase the beauty of field archery together!
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary-foreground/70 mb-4">Want to see more? Browse more albums on Flickr.</p>
          <a href="https://flickr.com/photos/198763833@N05/albums/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
            Browse Flickr Albums <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Albums;
