export interface ProjectSummary {
  slug: string;
  shortName: string;
  tag: string;
  loc: string;
  metaLines: string[];
}

export const BRAND_INFO = {
  name: 'NOVERA — TRUE REALITY',
  director: 'D. Venkatesh',
  designation: 'Founder & Director',
  phonePrimary: '+91 88979 01867',
  phoneSecondary: '+91 91600 01840',
  email: 'noveratruereality@gmail.com',
  whatsappBase: 'https://wa.me/918897901867',
};

export const PROJECTS_SUMMARY: ProjectSummary[] = [
  {
    slug: 'elite-future-county',
    shortName: 'Elite Future County',
    tag: 'DTCP & TG RERA',
    loc: 'Yacharam · Bharat Future City',
    metaLines: ['28 Acres · 165–400 Sq.Yds', '₹16,500 / Sq.Yd'],
  },
  {
    slug: 'suvarna-sampada',
    shortName: 'Vaarahi Suvarna Sampada',
    tag: 'HMDA Approved',
    loc: 'Shadnagar Town (Municipal Limits)',
    metaLines: ['94 Plots · 31,749 Sq.Mts', '₹13,999 / Sq.Yd'],
  },
  {
    slug: 'royal-paradise',
    shortName: 'Royal Paradise',
    tag: 'HMDA & RERA',
    loc: 'Indresham · Patancheru',
    metaLines: ['Luxury Villa Plots', '₹26,999 / Sq.Yd'],
  },
  {
    slug: 'magadha',
    shortName: 'Magadha',
    tag: 'Mega Township',
    loc: 'Kadthal · Srisailam Highway',
    metaLines: ['500+ Acres Integrated', 'Resort & Theme Parks'],
  },
  {
    slug: 'kadthal-plots',
    shortName: 'Kadthal Open Plots',
    tag: 'Spot Registration',
    loc: 'Maqtha Madaram · Kadthal',
    metaLines: ['Clear Title Highway Plots', 'Srisailam Corridor'],
  },
  {
    slug: 'sri-lakshmi-nagar',
    shortName: 'Sri Lakshmi Nagar',
    tag: 'DTCP & RERA',
    loc: 'Yacharam · NH-565',
    metaLines: ['Phase 1 & 2 · 10 Acres', '₹12,999 / Sq.Yd'],
  },
];
