export interface BrandInfo {
  name: string;
  tagline: string;
  director: string;
  designation: string;
  phonePrimary: string;
  phonePrimaryHref: string;
  phoneSecondary: string;
  phoneSecondaryHref: string;
  email: string;
  whatsappBase: string;
  officeMapUrl: string;
  officeMapEmbed: string;
  officeShort: string;
  villaMapUrl: string;
  villaMapEmbed: string;
}

export interface TrustLogo {
  img: string;
  title: string;
  sub: string;
  alt: string;
}

export interface ProjectBadge {
  k: string;
  v: string;
}

export interface RateRow {
  lbl: string;
  val: string;
  featured?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  cap: string;
}

export interface HighlightList {
  title: string;
  items: string[];
}

export interface VideoItem {
  src: string;
  kicker: string;
  cap: string;
}

export interface StatItem {
  n: string;
  pct?: string;
  t: string;
}

export interface ConnectivityItem {
  time: string;
  place: string;
}

export interface ThemeSpace {
  title: string;
  desc: string;
}

export interface Project {
  slug: string;
  shortName: string;
  title: string;
  pageTitle: string;
  heroClass: string;
  tag: string;
  loc: string;
  metaLines: string[];
  logo: string;
  logoAlt: string;
  tagline?: string;
  desc: string;
  badges: ProjectBadge[];
  rateSectionTitle?: string;
  rateRows?: RateRow[];
  rateNote?: string;
  rateNotes?: string[];
  rateImage?: GalleryItem;
  officeBox?: string;
  sideList?: HighlightList;
  priceCard?: {
    strike: string;
    final: string;
    unit: string;
    note: string;
  };
  pdfCard?: {
    title: string;
    desc: string;
    href: string;
    office: string;
  };
  heroPriceCard?: {
    strike: string;
    final: string;
    unit: string;
    lines: string[];
  };
  statsTitle?: string;
  stats?: StatItem[];
  highlightsTitle?: string;
  lists?: HighlightList[];
  connectivity?: ConnectivityItem[];
  themes?: ThemeSpace[];
  amenities?: HighlightList[];
  mapKicker: string;
  mapAddr: string;
  mapUrl: string;
  mapEmbed: string;
  videosTitle?: string;
  videos?: VideoItem[];
  singleVideo?: { src: string; title: string };
  mediaPair?: {
    title: string;
    image: GalleryItem;
    video: VideoItem;
  };
  galleryTitle?: string;
  gallery?: GalleryItem[];
  photosAndVideo?: {
    title: string;
    photos: { src: string; cap: string }[];
    video: VideoItem;
  };
  ctaTitle: string;
  ctaSub: string;
  showMapInCta: boolean;
}

export const BRAND: BrandInfo = {
  name: 'NOVERA',
  tagline: 'TRUE REALITY',
  director: 'D. VENKATESH',
  designation: 'Director',
  phonePrimary: '+91 8897901867',
  phonePrimaryHref: '+918897901867',
  phoneSecondary: '+91 9160001840',
  phoneSecondaryHref: '+919160001840',
  email: 'noveratruereality@gmail.com',
  whatsappBase: 'https://wa.me/918897901867',
  officeMapUrl:
    'https://maps.google.com/maps?q=Ganesha+Towers,+Road+No+7,+Balaji+Nagar+Colony,+Nizampet,+Hyderabad+500090',
  officeMapEmbed:
    'https://maps.google.com/maps?q=Ganesha+Towers,+Road+No+7,+Balaji+Nagar+Colony,+Nizampet,+Hyderabad+500090&z=16&output=embed',
  officeShort: 'Ganesha Towers, Road No. 7, Balaji Nagar Colony, Nizampet, Hyderabad – 500090',
  villaMapUrl:
    'https://www.google.com/maps/place//@17.599349,78.4489535,17z/data=!4m6!1m5!3m4!2zMTfCsDM1JzU5LjQiTiA3OMKwMjcnMDYuOCJF!8m2!3d17.5998344!4d78.451889?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  villaMapEmbed: 'https://maps.google.com/maps?q=17.5998344,78.451889&z=15&output=embed',
};

export const TRUST_LOGOS: TrustLogo[] = [
  { img: '/images/Hmda.png', title: 'HMDA', sub: 'Approved Layouts', alt: 'HMDA Approved' },
  { img: '/images/DTCP-icon.png', title: 'DTCP', sub: 'Approved Layouts', alt: 'DTCP Approved' },
  { img: '/images/rera-advisory.jpg', title: 'TG RERA', sub: 'Registered Projects', alt: 'TG RERA Registered' },
  { img: '/images/cleartitleproperties-color.jpg', title: 'Clear Title', sub: 'Spot Registration', alt: 'Clear Title Properties' },
  { img: '/images/Bank-loan-approved-PNG.png', title: 'Bank Loans', sub: 'Approved Sites', alt: 'Bank Loan Approved' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'elite-future-county',
    shortName: 'Elite Future County',
    title: 'ELITE FUTURE COUNTY',
    pageTitle: 'Elite Future County — Bharat Future City | NOVERA TRUE REALITY',
    heroClass: '',
    tag: 'DTCP & TG RERA · 28 Acres',
    loc: 'Bharat Future City @ Yacharam, Ranga Reddy',
    metaLines: ['₹15,999 – ₹16,000 / Sq.yd · Bank Loans', 'DTCP: L.P. No. 230/2021/H', 'TG RERA: P02400006514'],
    logo: '/images/Elite Future County Skyline Logo.png',
    logoAlt: 'Elite Future County Logo',
    tagline: '“Future Growth Begins Here — DTCP, TG RERA & FCDA Approved.”',
    desc: 'A 28-acre open-plot mega venture by SGD Developers positioned at Bharat Future City @ Yacharam, facing the 100 ft. Future City–Sagar Highway near the 300/330 ft. Greenfield Highway, AI City, Skill Development University, Amazon Data Centre, and Foxconn.',
    badges: [
      { k: 'DTCP Approved', v: 'L.P. No. 230/2021/H' },
      { k: 'TG RERA', v: 'P02400006514' },
      { k: 'Offer Price', v: '₹15,999 / sq.yd' },
      { k: 'Developer', v: 'SGD Developers' },
      { k: 'Project Size', v: '28 Acres · Bank Loans' },
    ],
    rateSectionTitle: 'Rate Card',
    rateRows: [
      { lbl: 'Offer Price (Flyer) / Standard Price', val: '₹15,999 – ₹16,000 / sq.yd', featured: true },
      { lbl: 'East Facing', val: '+ ₹300 / sq.yd' },
      { lbl: '40 Feet East Facing', val: '+ ₹500 / sq.yd' },
      { lbl: '40 Feet Road Facing', val: '+ ₹300 / sq.yd' },
      { lbl: 'Any Corner (S/E, S/W, N/W) 33 Feet Road', val: '+ ₹500 / sq.yd' },
      { lbl: '40 Feet Any Corner (S/E, S/W, N/W)', val: '+ ₹700 / sq.yd' },
      { lbl: 'North East Facing 33 Feet Road', val: '+ ₹750 / sq.yd' },
      { lbl: '40 Feet North East Facing', val: '+ ₹1,000 / sq.yd' },
      { lbl: 'Bank Loan Processing', val: '+ ₹500 / sq.yd' },
      { lbl: 'Corpus Fund', val: '+ ₹100 / sq.yd' },
    ],
    rateNote: 'Note: Mortgage plots not for sale. Bank loans available.',
    rateImage: { src: '/images/WhatsApp Image 2026-12-27 at 7.09.30 PM (1).jpeg', alt: 'Elite Future County Official Rate Card', cap: 'Official Rate Card' },
    highlightsTitle: 'Location & Project Highlights',
    lists: [
      {
        title: 'Location Highlights',
        items: [
          'Near Bharat Future City',
          'Near Skill Development University',
          'Near Artificial Intelligence City (AI City)',
          'Near Fourth City Electronics Hub',
          'Near Health Hub & Life Science Hub',
          'Near Environment Use Zone & Sports Hub',
          'Near Amazon Data Centre',
          'Near Govt. Medical College',
          'Near Foxconn Company',
          'Near 330 Feet Green Field Highway',
        ],
      },
      {
        title: 'Project Highlights',
        items: [
          '28 Acres Mega Venture',
          'Amaravathi to Future City 300 Ft. Green Field Highway',
          'Future City to Sagar Highway 100 Ft. Road Facing',
          '40 & 33 Feet B.T. Roads',
          'Grand Entrance Arch & Avenue Plantation',
          'Underground Electricity & Drainage',
          'Parks & Children Play Area',
          'Overhead Water Tank & Individual Plot Water Tap',
          '24×7 Security',
          '100% Vasthu Compliant',
        ],
      },
    ],
    mapKicker: 'Site Pin Location',
    mapAddr: 'Bharat Future City @ Yacharam, Ranga Reddy, Telangana',
    mapUrl: 'https://maps.google.com/maps?q=Yacharam,+Ranga+Reddy,+Telangana',
    mapEmbed: 'https://maps.google.com/maps?q=Yacharam,+Ranga+Reddy,+Telangana&z=14&output=embed',
    videosTitle: 'Project Videos',
    videos: [
      { src: '/videos/WhatsApp Video 2026-12-27 at 7.09.30 PM.mp4', kicker: 'Promo Reel', cap: 'Yacharam Mandal · Future Growth Overview' },
      { src: '/videos/WhatsApp Video 2026-12-27 at 7.09.31 PM.mp4', kicker: 'Development Update', cap: "40' & 33' Blacktop BT Road Laying" },
      { src: '/videos/WhatsApp Video 2026-12-27 at 7.09.31 PM (1).mp4', kicker: 'Site Walkthrough', cap: 'Walkways, Plantation & Electric Lines' },
    ],
    galleryTitle: 'Brochure & Route Map',
    gallery: [
      { src: '/images/WhatsApp Image 2026-12-27 at 7.09.30 PM.jpeg', alt: 'Elite Future County Brochure & Route Map', cap: 'Brochure & Route Map' },
      { src: '/images/WhatsApp Image 2026-12-27 at 7.09.30 PM (1).jpeg', alt: 'Elite Future County Rate Card', cap: 'Official Rate Card' },
    ],
    ctaTitle: 'Interested in Elite Future County?',
    ctaSub: 'Schedule a site visit to Bharat Future City @ Yacharam with Novera True Reality.',
    showMapInCta: false,
  },
  {
    slug: 'suvarna-sampada',
    shortName: 'Vaarahi Suvarna Sampada',
    title: 'VAARAHI SUVARNA SAMPADA',
    pageTitle: 'Vaarahi Suvarna Sampada — Shadnagar | NOVERA TRUE REALITY',
    heroClass: 'hero-entrance',
    tag: 'HMDA Approved · 94 Plots',
    loc: 'Shadnagar Town (Municipal Limits), Ranga Reddy',
    metaLines: ['₹22,999 → Final ₹20,000 / Sq.yd', 'LP No: 000003/LO/Plg/HMDA/2023', 'Suvarnabhoomi Infra Developers'],
    logo: '/images/Elegant Suvarna Sampada Real Estate Logo.png',
    logoAlt: 'Vaarahi Suvarna Sampada Logo',
    tagline: '“Community Living at Its Finest.”',
    desc: 'A project by Suvarnabhoomi Infra Developers Pvt. Ltd. (TREDA · CREDAI · ISO 9001:2015, trusted by 25,000+ valued customers) situated in Sy. Nos. 19/P, 22/P & 30/P, Farooq Nagar (V) & (M), within Shadnagar Town Municipal Limits—offering peaceful living, prime NH-44 connectivity, and pollution-free surroundings.',
    badges: [
      { k: 'HMDA Approved', v: 'LP No: 000003/LO/Plg/HMDA/2023' },
      { k: 'Total Plots', v: '94 Plots (Ac 7 – 33.83 Gts)' },
      { k: 'Developer', v: 'Suvarnabhoomi Infra' },
      { k: 'Location', v: 'Shadnagar Town, Ranga Reddy' },
    ],
    priceCard: {
      strike: 'Suvarnabhoomi Selling Price: ₹22,999 / sq.yd',
      final: '₹20,000',
      unit: 'Our Final Price · Per Sq. Yard',
      note: 'Facing, corner & 40ft road charges extra. Plot registration cost extra. Terms & conditions apply. Existing 60\'-0" wide road + 12.19m (40\') & 9.14m (30\') internal roads · Water harvesting pit: 4\'×4\'×6\'.',
    },
    pdfCard: {
      title: 'Official Project Leaflet (PDF)',
      desc: 'Download or view the complete 2-page Vaarahi Suvarna Sampada leaflet with entrance arch render, location map, highlights, and developer credentials.',
      href: '/docs/Leaflet 28-01-2026 - 8.pdf',
      office: '#8-2-680/3, 3rd Floor, Opp SBI Bank, Road No.12, Banjara Hills, Hyderabad, Telangana – 500034 · info@suvarnabhoomiinfra.com · www.suvarnabhoomiinfra.com',
    },
    statsTitle: 'Open Plot Price & Landuse Analysis',
    stats: [
      { n: '31,749.67', pct: '100.00%', t: 'Total Area (Sq.Mts · 37,973.53 Sq.Yds)' },
      { n: '18,468.06', pct: '58.17%', t: 'Plotted Area (94 Plots)' },
      { n: '9,695.64', pct: '30.54%', t: 'Roads Area (Sq.Mts)' },
      { n: '2,381.87', pct: '7.50%', t: 'Open Spaces Area (Sq.Mts)' },
      { n: '1,204.10', pct: '3.79%', t: 'Social Infra (2.50%) & Utility (1.29%)' },
    ],
    highlightsTitle: 'Project & Location Highlights',
    lists: [
      {
        title: 'Project Highlights',
        items: [
          'HMDA Approved Layout (LP No: 000003/LO/Plg/HMDA/2023)',
          'Under Ground Drainage',
          'Under Ground Electricity along with Street Lights',
          'CC Roads & Footpath Covered Tiles',
          'Entire Layout Compound Wall with Entrance Arch',
          "Children's Park Area",
          'Water Harvesting Pits & Water Sump',
          'Individual Water Line Connection to Each Plot',
          'Vaastu Compliant',
          '24 × 7 Security',
        ],
      },
      {
        title: 'Location Highlights',
        items: [
          '2 Min Drive from NH44 (Bangalore Highway)',
          '5 Min Drive from NRSC (National Remote Sensing Centre)',
          'Within Shadnagar Town (Municipal Limits)',
          '10 Min Drive from LV Prasad Eye Institute, Kothur',
          '10 Min Drive from upcoming International Zoo Park',
          '25 Min Drive from RGIA (Shamshabad International Airport)',
        ],
      },
    ],
    mapKicker: 'Exact Site Location',
    mapAddr: 'Farooq Nagar (V) & (M), Shadnagar Town, Ranga Reddy',
    mapUrl: 'https://maps.app.goo.gl/KvQFYi7xja8hLxmJ6?g_st=aw',
    mapEmbed: 'https://maps.google.com/maps?q=36Q2%2BRVW,+Farooq+Nagar,+Shadnagar,+Telangana&z=15&output=embed',
    galleryTitle: 'Proposed Residential Layout Plan',
    gallery: [
      { src: '/images/Screenshot 2026-12-27 201153.png', alt: 'Vaarahi Suvarna Sampada Residential Open Plotted Layout Plan', cap: 'Sy. Nos. 19/P, 22/P & 30/P · 94 Plots · Farooq Nagar, Shadnagar' },
    ],
    ctaTitle: 'Interested in Vaarahi Suvarna Sampada?',
    ctaSub: 'Lock in our exclusive ₹20,000 / sq.yd final price with Novera True Reality.',
    showMapInCta: true,
  },
  {
    slug: 'royal-paradise',
    shortName: 'Royal Paradise',
    title: 'ROYAL PARADISE',
    pageTitle: 'Royal Paradise — Indresham | NOVERA TRUE REALITY',
    heroClass: 'hero-facade',
    tag: 'HMDA Approved Plots',
    loc: 'Rameshwaram Banda, Indresham, Hyderabad',
    metaLines: ['₹32,000 / Sq.yd · 110 Plots', '125, 150, 200+ Sq.yds · Spot Registration'],
    logo: '/images/Royal Paradise Green Skyline Logo.png',
    logoAlt: 'Royal Paradise Logo',
    desc: 'A clear-title, HMDA-approved open-plot gated layout by Mythri Projects at Rameshwaram Banda, Indresham—featuring 110 Vaastu-compliant plots along an existing 40\'-0" wide road with wide 30\'-0" internal roads, generous open spaces, and spot registration.',
    badges: [
      { k: 'Approval', v: 'HMDA Approved' },
      { k: 'Price', v: '₹32,000 / sq.yd' },
      { k: 'Total Plots', v: '110 Plots' },
      { k: 'Plot Sizes', v: '125, 150, 200+ sq.yds' },
      { k: 'Developer', v: 'Mythri Projects' },
    ],
    rateSectionTitle: 'Rate Card & Project Features',
    rateRows: [
      { lbl: 'Base Price', val: '₹32,000 / sq.yd', featured: true },
      { lbl: 'East Facing Plots', val: '+ ₹100 / sq.yd' },
      { lbl: 'All Corner Plots', val: '+ ₹200 / sq.yd' },
      { lbl: 'North East Plots', val: '+ ₹300 / sq.yd' },
      { lbl: 'Registration', val: 'Spot Registration' },
    ],
    officeBox: 'Mythri Projects, Flat No. 207, 208, 3rd Floor, Hema Durga Plaza, Above More Super Market, Alwyn X Road, Miyapur, Hyderabad – 500 049, T.S., India · www.mythriprojects.com',
    sideList: {
      title: 'Project Amenities',
      items: [
        '100% Vaastu Compliant',
        'Clear Title',
        'Spot Registration',
        "Black Top Roads (40' & 30')",
        'Underground Drainage',
        'Electricity',
        'Compound Wall',
        'Plot Sizes: 125, 150, 200+ sq.yds',
        'Avenue Plantation',
        '24×7 Security',
        'Water Sump',
      ],
    },
    stats: [
      { n: '110', t: 'Total Residential Plots' },
      { n: '2,189.9', t: 'Sq.Yds Total Open Space Parks' },
      { n: '755.45', t: 'Sq.Yds Social Infrastructure' },
      { n: "40' / 30'", t: 'Main & Internal Road Widths' },
    ],
    mapKicker: 'Exact Site Location',
    mapAddr: 'Rameshwaram Banda, Indresham, Hyderabad',
    mapUrl: 'https://goo.gl/maps/dE3CTmXhWfdc73W27',
    mapEmbed: 'https://maps.google.com/maps?q=Rameshwaram+Banda,+Indresham,+Hyderabad,+Telangana&z=15&output=embed',
    singleVideo: { src: '/videos/WhatsApp Video 2026-12-27 at 7.11.19 PM.mp4', title: 'Site Video' },
    galleryTitle: 'HMDA Approved Layout Plan',
    gallery: [
      { src: '/images/Screenshot 2026-12-27 195604.png', alt: 'Royal Paradise HMDA Approved Layout Plan', cap: 'Royal Paradise Master Layout (Plots 1–110)' },
    ],
    ctaTitle: 'Interested in Royal Paradise?',
    ctaSub: 'Schedule a guided site visit to Rameshwaram Banda, Indresham with Novera True Reality.',
    showMapInCta: true,
  },
  {
    slug: 'magadha',
    shortName: 'Magadha',
    title: 'MAGADHA',
    pageTitle: 'Magadha — Luxury Villa Plots | NOVERA TRUE REALITY',
    heroClass: 'hero-rooftop',
    tag: 'Luxury Villa Plots',
    loc: 'Integrated Township · Kadthal, Srisailam Highway',
    metaLines: ['₹16,500 / Sq.yd · Booking ₹1,00,000', 'DTCP: TLP No 261/2023/H', 'TS RERA: P02400008668'],
    logo: '/images/Maqadha Elephant Landscape Logo.png',
    logoAlt: 'Magadha Integrated Township Logo',
    tagline: '“Dream the Life You Truly Deserve.”',
    desc: 'Magadha is a beautifully planned luxury villa-plot community that embraces you with luxury, greenery, and harmony at every step. Its thoughtful design philosophy blends modern comforts with natural elegance—creating a sanctuary beside Maisigandi Temple where wellness, connectivity, and peace become a way of life.',
    badges: [
      { k: 'DTCP Approved', v: 'TLP No : 261/2023/H' },
      { k: 'TS RERA', v: 'P02400008668' },
      { k: 'Project Type', v: 'Luxury Villa Plots' },
      { k: 'Developer', v: 'IndoQatar Projects Pvt. Ltd.' },
    ],
    rateSectionTitle: 'Rate Card & Booking Terms',
    rateRows: [
      { lbl: 'Base Price', val: '₹16,500 / sq.yd', featured: true },
      { lbl: 'Booking Amount', val: '₹1,00,000' },
      { lbl: 'Plot Allotment', val: 'After 25% Payment' },
      { lbl: 'Registration', val: 'Within 45 Days' },
    ],
    rateNotes: [
      'North East Facing Plots: ₹500/- extra per sq.yd',
      'East Facing Plots: ₹300/- extra per sq.yd',
      'Commercial Plots: ₹20,000/- per sq.yd',
      'Registration charges to be paid by customer',
    ],
    officeBox: 'Indoqatar Projects Private Limited, Mukta Elite, Kavuri Hills, Madhapur, Hyderabad – 500 033 · www.indoqatar.com',
    rateImage: { src: '/images/WhatsApp Image 2026-12-27 at 7.08.49 PM.jpeg', alt: 'Magadha Official Rate Card', cap: 'Official Rate Card' },
    singleVideo: { src: '/videos/WhatsApp Video 2026-12-27 at 7.08.49 PM (1).mp4', title: 'Drone Tour Video' },
    connectivity: [
      { time: 'Beside', place: 'Maisigandi Temple' },
      { time: '2 min', place: 'Future City' },
      { time: '10 min', place: 'RRR (Regional Ring Road)' },
      { time: '15 min', place: 'Medical College' },
      { time: '15 min', place: 'Amazon Data Centre' },
      { time: '15 min', place: 'Fab City' },
      { time: '20 min', place: 'ORR Tukkuguda' },
      { time: '20 min', place: 'World Medical Tourism Hub' },
      { time: '25 min', place: 'Wonderla' },
      { time: '25 min', place: 'RGIA International Airport' },
      { time: '25 min', place: 'RR Dist. Collector Office' },
      { time: '25 min', place: 'Wipro SEZ' },
      { time: '25 min', place: 'Foxconn' },
      { time: '30 min', place: 'TCS Adibatla' },
    ],
    mapKicker: 'Exact Site Location',
    mapAddr: 'Kadthal, Near Maisigandi Temple, Srisailam Highway, Hyderabad',
    mapUrl: 'https://maps.app.goo.gl/hMFX46uT4nz9c2PH6?g_st=aw',
    mapEmbed: 'https://maps.google.com/maps?q=Maisigandi+Temple,+Kadthal,+Srisailam+Highway,+Telangana&z=15&output=embed',
    themes: [
      { title: 'Surya Bhagwan Entrance Arch', desc: 'A grand sculpted theme entrance arch welcoming residents and visitors onto wide blacktop avenues framed by lush avenue plantation.' },
      { title: 'Sivoham Theme Park', desc: 'A serene spiritual and landscaped park designed for peaceful mornings, reflection, and community gatherings amidst greenery.' },
      { title: 'Planned Layout & Open Spaces', desc: "North-oriented plots with dedicated project amenities space, multiple reserved open-space parks, and wide 33'–50' internal roads." },
    ],
    amenities: [
      {
        title: 'Hospitality & Convenience',
        items: ['Banquet Hall & Convention Centre', 'Restaurant', 'Supermarket', 'Guest Rooms', 'Board Room', 'Event Hall'],
      },
      {
        title: 'Sports & Active Life',
        items: ['Basketball Court', 'Squash Court', 'Badminton Court', 'Swimming Pool & Water Sports', 'Billiards, Snooker, Foosball & Table Tennis', 'Gym, Outdoor Gym & Jogging Track'],
      },
      {
        title: 'Wellness & Leisure',
        items: ['Yoga / Meditation Centre', 'Aerobics Hall', 'Salon & Spa', 'Mini Theatre & VR Game Zone', 'Go-Karting & Trampoline', 'Rain Dance Floor, Fun Zone & Avenue Plantation'],
      },
    ],
    galleryTitle: 'Master Layout & Brochure',
    gallery: [
      { src: '/images/magadha-layout.jpg', alt: 'Magadha DTCP Approved Master Layout Plan', cap: 'DTCP Master Layout (TLP No: 261/2023/H)' },
      { src: '/images/magadha-brochure.jpg', alt: 'Magadha Amenities, Theme Parks and Location Map Brochure', cap: 'Connectivity, Amenities & Location Map' },
    ],
    ctaTitle: 'Interested in Magadha?',
    ctaSub: 'Schedule a guided site visit to Kadthal on Srisailam Highway with Novera True Reality.',
    showMapInCta: true,
  },
  {
    slug: 'kadthal-madaram',
    shortName: 'Kadthal Open Plots',
    title: 'KADTHAL OPEN PLOTS',
    pageTitle: 'Kadthal Open Plots (Maqtha Madaram) | NOVERA TRUE REALITY',
    heroClass: 'hero-penthouse',
    tag: 'DTCP Approved Plots · 15.7 Acres',
    loc: 'Maqtha Madaram (V), Kadthal (M), Rangareddy',
    metaLines: ['₹16,000 → Final ₹13,000 / Sq.yd', 'DTCP: L.P. No: 22/2023/H', 'Sy.No: 59, 60(P) & 67(P)'],
    logo: '/images/Screenshot 2026-12-27 200319.png',
    logoAlt: 'Maqtha Madaram Kadthal DTCP Layout Plan',
    desc: 'A 15-acre, 28.21-gunta DTCP-approved open-plot layout located in Sy.No. 59, 60(P) & 67(P) of Maqtha Madaram Village, Kadthal Mandal, Rangareddy District. Designed with wide 40\'-0" and 33\'-0" blacktop internal roads, street lighting, and 10% dedicated park open spaces.',
    badges: [
      { k: 'DTCP Approved', v: 'L.P. No: 22/2023/H' },
      { k: 'Total Area', v: 'Ac 15 – 28.21 Gts (63,556.89 Sqm)' },
      { k: 'Road Widths', v: '40\'-0" & 33\'-0" BT Roads' },
      { k: 'Survey Nos', v: '59, 60(P) & 67(P)' },
    ],
    heroPriceCard: {
      strike: '₹16,000 / sq.yd',
      final: '₹13,000',
      unit: 'Per Sq. Yard (Final Price)',
      lines: [
        'DTCP L.P. No: 22/2023/H',
        'Village: Maqtha Madaram (V), Kadthal (M)',
        'District: Rangareddy District',
      ],
    },
    statsTitle: 'Area Statement',
    stats: [
      { n: '76,013', pct: '100.00%', t: 'Total Site Area (Sq.Yds)' },
      { n: '44,726', pct: '58.84%', t: 'Net Plotted Area (Sq.Yds)' },
      { n: '23,682', pct: '31.16%', t: 'Road Area (Sq.Yds)' },
      { n: '7,603', pct: '10.00%', t: 'Park Open Space (Sq.Yds)' },
    ],
    mapKicker: 'Exact Site Location',
    mapAddr: 'Maqtha Madaram (V), Kadthal (M), Rangareddy District',
    mapUrl: 'https://maps.app.goo.gl/Zkm6BVJ9T23ghPMdA?g_st=aw',
    mapEmbed: 'https://maps.google.com/maps?q=Maqtha+Madaram,+Kadthal,+Rangareddy,+Telangana&z=15&output=embed',
    mediaPair: {
      title: 'Boundary Plan & Video Walkthrough',
      image: { src: '/images/Screenshot 2026-12-27 200319.png', alt: 'DTCP Approved Layout L.P. No 22/2023/H Maqtha Madaram Kadthal', cap: 'DTCP Layout Plan (L.P. No: 22/2023/H)' },
      video: { src: '/videos/WhatsApp Video 2026-12-27 at 7.12.22 PM.mp4', kicker: 'Site Drive-Through', cap: 'Approach Road, Blacktop BT Roads & Street Lights' },
    },
    ctaTitle: 'Interested in Kadthal Open Plots?',
    ctaSub: 'Schedule a site visit to Maqtha Madaram, Kadthal with Novera True Reality.',
    showMapInCta: true,
  },
  {
    slug: 'sri-lakshmi-nagar',
    shortName: 'Sri Lakshmi Nagar',
    title: 'SRI LAKSHMI NAGAR',
    pageTitle: 'Sri Lakshmi Nagar — Yacharam NH-565 | NOVERA TRUE REALITY',
    heroClass: 'hero-night',
    tag: 'HMDA Highway Facing · 124 Plots',
    loc: 'Yacharam · 200 ft Nagarjuna Sagar NH-565',
    metaLines: ['₹19,000 / Sq.yd · Bank Loans', 'LP No: 000363/LO/Plg/HMDA/2021'],
    logo: '/images/Future City Developers Logo.png',
    logoAlt: 'Future City Infra Developers Logo',
    tagline: '“Invest TODAY and enjoy a BEAUTIFUL TOMORROW.”',
    desc: 'A highway-facing HMDA & TG RERA approved premium villa-plot venture by Future City Infra Developers in Sy. Nos. 12/Part, 13/Part, 445 & 446, Yacharam (Village & Mandal), Ranga Reddy District—adjacent to the Fourth City Gate, just 2 minutes from RRR, and facing the 200 ft Hyderabad–Nagarjuna Sagar Highway (NH-565).',
    badges: [
      { k: 'HMDA Approved', v: 'LP No: 000363/LO/Plg/HMDA/2021' },
      { k: 'Price', v: '₹19,000 / sq.yd' },
      { k: 'Total Plots', v: '124 Plots' },
      { k: 'Developer', v: 'Future City Infra Developers' },
      { k: 'Finance', v: 'TG RERA · Bank Loan Available' },
    ],
    rateSectionTitle: 'Rate Card & Landuse Analysis',
    rateRows: [
      { lbl: 'Base Price', val: '₹19,000 / sq.yd', featured: true },
      { lbl: 'East Facing Plot', val: '+ ₹300 / sq.yd' },
      { lbl: 'North–East Facing Plot', val: '+ ₹500 / sq.yd' },
      { lbl: 'Each Corner Plot', val: '+ ₹200 / sq.yd' },
      { lbl: 'Plot Sizes', val: '150, 166+ Sq.Yds' },
    ],
    officeBox: 'Flat No. 401, Sri Rama Residency, White Field, Kondapur, Hyderabad – 500 084 · info@futurecityinfradevelopers.com · www.futurecityinfradevelopers.com',
    sideList: {
      title: 'Key Layout Specifications',
      items: [
        'Total Layout Area: 8 Acres 5.98 Guntas (39,443.73 Sq.Yds)',
        'Net Layout Area: 7 Acres 36.17 Guntas (38,257.76 Sq.Yds)',
        'Road Widening Area: 991.60 Sq.Mts',
        'Total Residential Plots: 124 Plots',
        'Facing 200 ft Hyderabad–Nagarjuna Sagar NH-565 & Proposed 100 ft Road',
        "Water Harvesting Pit Size: 4' × 4' × 6'",
      ],
    },
    stats: [
      { n: '22,686.65', pct: '59.30%', t: 'Plotted Area (Sq.Yds)' },
      { n: '11,431.96', pct: '29.88%', t: 'Roads Area (Sq.Yds)' },
      { n: '2,879.23', pct: '7.53%', t: 'Open Spaces Park (Sq.Yds)' },
      { n: '959.36', pct: '2.51%', t: 'Social Infrastructure (Sq.Yds)' },
      { n: '299.20', pct: '0.78%', t: 'Utility Area (Sq.Yds)' },
    ],
    highlightsTitle: 'Project & Location Highlights',
    lists: [
      {
        title: 'Project Highlights',
        items: [
          'HMDA Approved Layout (LP No: 000363/LO/Plg/HMDA/2021)',
          'Highway Facing Venture (NH-565)',
          "40' & 30' Blacktop Wide Roads",
          'Designer Landscaping Parks with Cycle Track',
          'Electricity with Street Lights',
          'Underground Drainage',
          'Overhead Water Tank & Borewell with Pumping System',
          'Avenue Plantation & Water Harvesting',
          'Entrance Arch with Gate Boundary',
          'Bank Loan Facility Available · 100% Vastu',
        ],
      },
      {
        title: 'Location Highlights',
        items: [
          '2 min. drive from Regional Ring Road (RRR)',
          'Adjacent to Fourth City Gate',
          'Near Amazon Data Centre at Meerkhanpet',
          'Near 200 ft connectivity road from Sagar Highway to Srisailam Highway',
          'Near proposed Nandwanparthy (V) master plan',
          'Close to Aerospace & ITSEZ, Adibatla',
          'Near Outer Ring Road (ORR)',
          '50 min. drive from International Airport',
        ],
      },
    ],
    mapKicker: 'Site Pin Location',
    mapAddr: '200 ft Nagarjuna Sagar NH-565, Yacharam, Ranga Reddy, Telangana',
    mapUrl: 'https://maps.google.com/maps?q=Yacharam+NH+565,+Ranga+Reddy,+Telangana',
    mapEmbed: 'https://maps.google.com/maps?q=Yacharam+NH+565,+Ranga+Reddy,+Telangana&z=14&output=embed',
    galleryTitle: 'Brochure & Master Layout',
    gallery: [
      { src: '/images/Screenshot 2026-12-27 202618.png', alt: 'Sri Lakshmi Nagar Brochure and Location Map', cap: 'Brochure, Location Map & Future City Master Plan' },
      { src: '/images/Screenshot 2026-12-27 202633.png', alt: 'Sri Lakshmi Nagar HMDA Approved Layout Plan', cap: 'HMDA Layout Plan (124 Plots · NH-565 Facing)' },
    ],
    photosAndVideo: {
      title: 'Site Photos & Drive-Through Video',
      photos: [
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.13 PM.jpeg', cap: 'Site View 1' },
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.13 PM (1).jpeg', cap: 'Site View 2' },
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.13 PM (2).jpeg', cap: 'Site View 3' },
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.14 PM.jpeg', cap: 'Site View 4' },
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.14 PM (1).jpeg', cap: 'Site View 5' },
        { src: '/images/WhatsApp Image 2026-12-27 at 7.16.14 PM (2).jpeg', cap: 'Site View 6' },
      ],
      video: { src: '/videos/WhatsApp Video 2026-12-27 at 7.16.12 PM.mp4', kicker: 'Site Drive-Through', cap: 'Blacktop Roads, Footpaths & Avenue Plantation' },
    },
    ctaTitle: 'Interested in Sri Lakshmi Nagar?',
    ctaSub: 'Schedule a site visit to Yacharam (NH-565 Highway Facing) with Novera True Reality.',
    showMapInCta: false,
  },
];
