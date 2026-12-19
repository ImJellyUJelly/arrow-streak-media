const defaultMetadata = {
  title: 'IOA Media',
  description: 'Professional archery photography for events, brands and sponsors across Europe.',
};

export const pageMetadata: Record<string, { title: string; description?: string }> = {
  '/': {
    title: 'Archery Photography Across Europe | Inside Out Archery Media',
    description: 'Professional archery photography across Europe for tournaments, brands and sponsors. Discover event coverage, promotional photography and commercial image licensing.',
  },
  '/services': {
    title: 'Professional Archery Photography Services | IOA Media',
    description: 'Explore tournament photography, brand and sponsor coverage, and commercial photo licensing from IOA Media.',
  },
  '/services/event-photography': {
    title: 'Archery Event Photographer in Europe | IOA Media',
    description: 'Book an archery event photographer in Europe for tournament action, awards, venue and sponsor coverage. See work from the GT Open and JVD Open.',
  },
  '/albums': { title: 'Archery Tournament Photos & Galleries | IOA Media' },
  '/calendar': { title: 'Archery Photography Coverage Calendar | IOA Media' },
  '/about': { title: 'Jelle Schräder – Archery Photographer | IOA Media' },
  '/contact': { title: 'Hire an Archery Photographer | IOA Media' },
};

export function getPageMetadata(pathname: string) {
  const route = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const metadata = pageMetadata[route];

  return {
    title: metadata?.title ?? defaultMetadata.title,
    description: metadata?.description ?? defaultMetadata.description,
  };
}
