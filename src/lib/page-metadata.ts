export const siteUrl = 'https://insideoutarcherymedia.com';
export const previewImageUrl = `${siteUrl}/opengraph-image.jpg`;

export const pageMetadata = {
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
  '/albums': {
    title: 'Archery Tournament Photos & Galleries | IOA Media',
    description: 'Browse archery tournament photos from the GT Open, the World Archery Field Championships and the 5 Nations Field Series on Flickr and Pixieset.',
  },
  '/calendar': {
    title: 'Archery Photography Coverage Calendar | IOA Media',
    description: 'See the archery tournaments on the IOA Media coverage calendar, including upcoming European 5 Nations Field Series rounds.',
  },
  '/about': {
    title: 'Jelle Schräder – Archery Photographer | IOA Media',
    description: 'Meet Jelle Schräder, an archer and photographer from Eindhoven covering tournaments and working with archery brands across Europe in English and Dutch.',
  },
  '/contact': {
    title: 'Hire an Archery Photographer | IOA Media',
    description: 'Contact Inside Out Archery Media about archery tournament photography, a brand or sponsor project, or licensing an existing photograph.',
  },
};

export type PagePath = keyof typeof pageMetadata;

export function canonicalPath(path: PagePath) {
  return path === '/' ? path : `${path}/`;
}

export function getPageMetadata(pathname: string) {
  const route = (pathname.toLowerCase().replace(/\/+$/, '') || '/') as PagePath;

  if (!Object.prototype.hasOwnProperty.call(pageMetadata, route)) {
    return {
      title: 'Page Not Found | IOA Media',
      description: 'The page you are looking for could not be found.',
      canonicalUrl: null,
      robots: 'noindex, follow',
    };
  }

  return {
    ...pageMetadata[route],
    canonicalUrl: `${siteUrl}${canonicalPath(route)}`,
    robots: 'index, follow',
  };
}
