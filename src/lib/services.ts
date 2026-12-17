export const services = [
  {
    label: 'Event Photography',
    path: '/services/event-photography/',
    description: 'Competition, venue and sponsor coverage for archery tournament organizers across Europe.',
  },
  {
    label: 'Brand & Sponsor Photography',
    path: '/services/#brands',
    description: 'Photography for brands that want to show their equipment, sponsored archers or presence at a tournament.',
  },
  {
    label: 'Commercial Image Licensing',
    path: '/services/#licensing',
    description: 'Enquire about using an existing IOA Media photo in a campaign, on a website or in a publication.',
  },
] as const;

export const serviceMetadata = {
  services: {
    title: 'Archery Photography Services | IOA Media',
    description: 'Explore tournament photography, brand and sponsor coverage, and commercial photo licensing from IOA Media.',
  },
  'services/event-photography': {
    title: 'Archery Event Photographer in Europe | IOA Media',
    description: 'Book an archery event photographer in Europe for tournament action, awards, venue and sponsor coverage. See work from the GT Open and JVD Open.',
  },
};
