/* ==========================================================================
   ORION MEDIA — SITE CONTENT
   --------------------------------------------------------------------------
   Everything the site displays lives in this one file. Edit here, not in the
   components. Copy and photography were pulled from orionmediaco.com.

   Photos are currently served from the Wix CDN. To host them yourself:
     1. Download the originals, drop them in /public/work/<slug>/
     2. Replace the img("...") calls below with "/work/<slug>/name.jpg"
   Nothing else needs to change.
   ========================================================================== */

const CDN = "https://static.wixstatic.com/media";

/**
 * Build a Wix CDN URL at whatever size you want.
 * @param {string} file  the media id, e.g. "72c67e_abc123~mv2.jpg"
 * @param {number} w     width in px
 * @param {number} h     height in px
 * @param {string} fp    optional focal point, e.g. "fp_0.43_0.31"
 * @param {string} name  optional friendly trailing filename
 */
export function img(file, w = 1600, h = 900, fp = "", name = "") {
  const focal = fp ? `,${fp}` : "";
  const tail = name || file;
  return `${CDN}/${file}/v1/fill/w_${w},h_${h}${focal},q_90,enc_auto/${tail}`;
}

/** Logos: fit rather than crop, so nothing gets sliced off. */
export function logo(file, w = 420, h = 220, name = "") {
  return `${CDN}/${file}/v1/fit/w_${w},h_${h},q_90,enc_auto/${name || file}`;
}

/* -------------------------------------------------------------------------- */
/*  BRAND                                                                     */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "Orion Media",
  legalName: "Orion Media, LLC",
  city: "Atlanta, Georgia",
  cityShort: "Atlanta, GA",
  est: "2017",
  tagline:
    "A full-service digital agency built to help your business succeed in today's ever-evolving media climate.",
  metaDescription:
    "Orion Media is a full-service digital marketing agency in Atlanta — video production, photography, drone, web design, and social media management.",
  url: "https://orion-media-five.vercel.app",
  email: "hello@orionmediaco.com", // TODO: swap for the real inbox
  social: {
    instagram: "https://instagram.com/orionmediaco",
    facebook: "http://www.facebook.com/orionmediacompany",
  },
};

/* -------------------------------------------------------------------------- */
/*  HERO — the headline is filled with these photos, which cross-fade          */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Atlanta · Est. digital agency",
  lines: ["We make", "Atlanta", "look good"],
  sub: "Video, photography, drone, web, and social for brands that need the work to land the first time.",
  images: [
    img("72c67e_5b6ad4c7c19d4886ae8663d3e331cc91~mv2_d_5888_3930_s_4_2.jpg", 2000, 1200),
    img("72c67e_394a09542c444cd08da7c5b03f727680~mv2.jpg", 2000, 1200, "fp_0.04_0.82"),
    img("72c67e_7a14ec53486e4119af14bbd3342c27b6~mv2.jpg", 2000, 1200),
    img("72c67e_27c8de71e9d140be8a925097312dc3de~mv2_d_2048_1360_s_2.jpg", 2000, 1200),
  ],
};

/* -------------------------------------------------------------------------- */
/*  THREE PILLARS (homepage copy, straight from the current site)              */
/* -------------------------------------------------------------------------- */

export const pillars = [
  {
    title: "Web Design",
    body: "In this current digital age, having a beautifully curated website is crucial to your business's success. We design all of our projects in-house — saving you time, money, and headaches.",
    tags: ["Strategy", "UX", "Build", "Launch"],
    image: img(
      "72c67e_6bacc9298a8f4014840c97d71eeaea78~mv2_d_7952_5304_s_4_2.jpg",
      1200, 900, "", "code.jpg"
    ),
  },
  {
    title: "Brand Development",
    body: "We use current social trends and targeting techniques designed to put your brand in front of the right audience — every time.",
    tags: ["Identity", "Social", "Targeting", "Growth"],
    image: img(
      "72c67e_a5bfe6457fe64bd39a2f5b666e97baa2~mv2_d_5760_3840_s_4_2.jpg",
      1200, 900, "", "social.jpg"
    ),
  },
  {
    title: "Content Creation",
    body: "We generate written and visual content, then make it work wherever your audience already is — blog, video, infographic, or feed.",
    tags: ["Video", "Photo", "Drone", "Editorial"],
    image: img(
      "72c67e_e67470e17a93421394abbdb52863e669~mv2_d_3409_2282_s_2.jpg",
      1200, 900, "", "content.jpg"
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  STATS — animated counters                                                  */
/* -------------------------------------------------------------------------- */

export const stats = [
  { value: 60, suffix: "+", label: "Brands served" },
  { value: 150, suffix: "+", label: "Projects delivered" },
  { value: 9, suffix: "", label: "Years in Atlanta" },
  { value: 40, suffix: "K+", label: "Hours on set" },
];

/* -------------------------------------------------------------------------- */
/*  PROCESS — the phases of an engagement                                      */
/* -------------------------------------------------------------------------- */

export const process = [
  {
    phase: "Phase 01",
    title: "Discover",
    body: "We get to know your brand and your goals through real conversations and research, so the work is pointed at the outcome from day one.",
  },
  {
    phase: "Phase 02",
    title: "Design",
    body: "Concepts take shape — direction, storyboards, and visual language. You see the idea before a single frame is captured.",
  },
  {
    phase: "Phase 03",
    title: "Capture",
    body: "Photo, video, and drone production on location or in studio. Every shot is planned with the edit and the platform already in mind.",
  },
  {
    phase: "Phase 04",
    title: "Deliver",
    body: "Edit, build, and publish. We hand off finished work — and keep it working wherever your audience already is.",
  },
];

/* -------------------------------------------------------------------------- */
/*  SERVICES — these are also the checkboxes on the contact form               */
/* -------------------------------------------------------------------------- */

export const services = [
  "Video Production",
  "Professional Photography",
  "Drone Photo/Video",
  "Content Creation",
  "Graphic Design",
  "Web Design",
  "Social Media Management",
  "Digital Ad Management",
  "Brand Recognition",
];

/* -------------------------------------------------------------------------- */
/*  WORK                                                                       */
/*  sector: Multifamily | Entertainment | Corporate | Development              */
/*  Set `images: []` and the card renders as a typographic tile instead.       */
/* -------------------------------------------------------------------------- */

export const projects = [
  {
    slug: "the-driving-club",
    title: "The Driving Club",
    sector: "Entertainment",
    year: "Road Atlanta",
    services: ["Web Design", "Marketing", "Photo & Video", "Social Media Management"],
    summary:
      "The Driving Club at Road Atlanta is your new favorite car club, centered around the nation's favorite track. The 2.54-mile circuit and long straightaways give you the room to really push a car.",
    link: "https://www.instagram.com/drivingclubra/",
    images: [
      { id: "72c67e_27c8de71e9d140be8a925097312dc3de~mv2_d_2048_1360_s_2.jpg" },
      { id: "72c67e_a998863e76b5413b8debe394c0c4f751~mv2_d_2048_1360_s_2.jpg" },
      { id: "72c67e_b6bf383aee41410b99e283f7b56e93fe~mv2.jpg" },
      { id: "72c67e_4b39a2eae5904fdab2c2ab30c8825937~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.29_0.46" },
      { id: "72c67e_1cbe4912ff9b4e0b8563f6eb0d107ee5~mv2_d_2048_1367_s_2.jpg" },
      { id: "72c67e_395d08c3dcb24613b4858ff59b1cd182~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.6_0.63" },
      { id: "72c67e_b26884594c224fa18c0d29a69d0a2948~mv2_d_2048_1367_s_2.jpg" },
      { id: "72c67e_8c3fcdf945bf424bba5f501a06ef9ef2~mv2.jpg" },
      { id: "72c67e_4942520157f44197890ada5867d1322f~mv2.jpg" },
    ],
  },
  {
    slug: "cortland-at-the-battery",
    title: "Cortland at The Battery",
    sector: "Multifamily",
    year: "Atlanta",
    services: ["Professional Photography", "Live Event Coverage", "Social Media Management"],
    summary:
      "A community built around the idea that hospitality is a given, every detail is worth a second thought, and every moment is a chance to go past what residents expected.",
    link: "https://www.cortlandatthebatteryatl.com",
    images: [
      { id: "72c67e_5b6ad4c7c19d4886ae8663d3e331cc91~mv2_d_5888_3930_s_4_2.jpg" },
      { id: "72c67e_7b9519259db645c8b6977e2951b7f87f~mv2_d_2048_1365_s_2.jpg" },
      { id: "72c67e_156f874a6ceb46c8be4e74e4487a3f14~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.62_0.35" },
      { id: "72c67e_125a5a3043b241b2a60e2fd908847738~mv2.jpg", fp: "fp_0.26_0.44" },
      { id: "72c67e_de82eb95e64741c7915ba42879ad9c61~mv2_d_2048_1638_s_2.jpg", fp: "fp_0.46_0.31" },
      { id: "72c67e_f9de9a9ac75f4830b866378f34cc328c~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.64_0.32" },
      { id: "72c67e_4ed0538c6554464b9044a9de6e2d7418~mv2_d_4922_3286_s_4_2.jpg", fp: "fp_0.28_0.39" },
      { id: "72c67e_ca3b9a6fd5a14bfa9bc6c1817f85a8e6~mv2_d_3880_2587_s_4_2.jpg", fp: "fp_0.49_0.27" },
      { id: "72c67e_0cd75d4d832942fe9303e2f98da9cb50~mv2.jpg" },
    ],
  },
  {
    slug: "oakley",
    title: "Oakley",
    sector: "Entertainment",
    year: "Southeast field marketing",
    services: ["Live Event Coverage", "Photo & Video", "Content Creation"],
    summary:
      "Field marketing activations across the Southeast — shot live, turned around fast, and cut for the feeds the brand actually publishes to.",
    link: "https://www.instagram.com/oakley/",
    images: [
      { id: "72c67e_ad9b8062fd824dd49682016d0930abfb~mv2.jpg", fp: "fp_0.6_0.46" },
      { id: "72c67e_c832ffe4dff34b72b9599e4c80731011~mv2.jpg", fp: "fp_0.73_0.6" },
      { id: "72c67e_d69f1760ebad422689e9a3f17b91bb76~mv2.jpg", fp: "fp_0.43_0.22" },
      { id: "72c67e_f6c9033ae2d74389ba7a2f85a9cd15ad~mv2.jpg" },
      { id: "72c67e_31b06df9cc234ebf9e474b5f4cd14d31~mv2.jpg" },
      { id: "72c67e_db4d3e0dc11647cda2d099b1a2dfd122~mv2.jpg", fp: "fp_0.64_0.42" },
      { id: "72c67e_ab2b8c2e999c4e309131b73dda90eb3d~mv2.jpg", fp: "fp_0.28_0.48" },
      { id: "72c67e_0492e46e00384d71b3b00e42068d8835~mv2.jpg", fp: "fp_0.53_0.41" },
      { id: "72c67e_8310d91eda5045b7bf696c471853724c~mv2.jpg", fp: "fp_0.36_0.45" },
    ],
  },
  {
    slug: "call-avalon-home",
    title: "Call Avalon Home",
    sector: "Multifamily",
    year: "Alpharetta",
    services: ["Marketing", "Professional Photography", "Live Event Coverage", "Social Media Management"],
    summary:
      "Avalon offers one- and two-bedroom homes built around modern comfort, with amenities and concierge service that make the whole district feel like part of the floor plan.",
    link: "http://www.instagram.com/callavalonhome",
    images: [
      { id: "72c67e_341b836fbea44c4ab7d13ed912dfdc13~mv2_d_5730_3824_s_4_2.jpg", fp: "fp_0.43_0.31" },
      { id: "72c67e_f41c3205f7044e598a353ab1af4eb519~mv2_d_2048_1367_s_2.jpg" },
      { id: "72c67e_7e47818ea4d7410490ca8d34d1336272~mv2_d_2048_1360_s_2.jpg", fp: "fp_0.44_0.37" },
      { id: "72c67e_0e28df2edac243e398355fbd45c3d32c~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.49_0.43" },
      { id: "72c67e_3f6bb3b74693423692c8a5444178b89c~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.41_0.32" },
      { id: "72c67e_a9cebd643f7d4428880362821993114d~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.51_0.48" },
      { id: "72c67e_65fb0e081b9849eda62cd3c037d3f3c5~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.27_0.39" },
      { id: "72c67e_cde299631ef74f81b1e657fc1a6973d0~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.6_0.32" },
      { id: "72c67e_e5afac2c29e6470495f406b590b3cf9d~mv2_d_5888_3930_s_4_2.jpg", fp: "fp_0.43_0.15" },
    ],
  },
  {
    slug: "atlanta-helicopters",
    title: "Atlanta Helicopters",
    sector: "Entertainment",
    year: "North Atlanta Executive",
    services: ["Photo & Video", "Drone Photo/Video", "Content Creation"],
    summary:
      "Aerial charter over metro Atlanta, shot from the air and the ground so the fleet, the skyline, and the experience all sell in the same frame.",
    link: "https://www.atlantaheli.com",
    images: [
      { id: "72c67e_394a09542c444cd08da7c5b03f727680~mv2.jpg", fp: "fp_0.04_0.82" },
      { id: "72c67e_db5edc57d2cd43e2bccac4c3316a7c2a~mv2.jpg" },
      { id: "72c67e_1e4568134b204b08837690ea6a04703b~mv2.jpg" },
      { id: "72c67e_b4bb36d155ef4d2291f6855588c2ed65~mv2.jpg" },
      { id: "72c67e_c0a9671fcb3440f5935e8ea07793f8f8~mv2.jpg" },
      { id: "72c67e_1be9ec4e33d545f4bfca5a9342bcab9c~mv2.jpg", fp: "fp_0.47_0.63" },
      { id: "72c67e_6f55b14ce3194ff49b43a364a3f0cfbe~mv2.jpg" },
      { id: "72c67e_5ea849116d0546ea9767e07a5ee10d72~mv2.jpg" },
      { id: "72c67e_394240a83ec74c6494a11f6f955167c7~mv2.jpg" },
    ],
  },
  {
    slug: "cortland-decatur-east",
    title: "Cortland Decatur East",
    sector: "Multifamily",
    year: "Decatur",
    services: ["Professional Photography", "Live Event Coverage", "Social Media Management"],
    summary:
      "Sunsets from the sky lounge, a 24/7 fitness center, and a yoga and spin studio — Decatur East's whole pitch is getting the commute back, so the work had to make the place feel close.",
    link: "",
    images: [
      { id: "72c67e_04ea03b432ad4342ba51d471eb67e443~mv2_d_5537_3696_s_4_2.jpg", fp: "fp_0.41_0.42" },
      { id: "72c67e_6d2ebe6eca30436eaa6b5cbb81e881c1~mv2_d_5455_3642_s_4_2.jpg", fp: "fp_0.35_0.49" },
      { id: "72c67e_20c76bbd17e4459da25735a3a0a8bb6d~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.27_0.39" },
      { id: "72c67e_a99cafc4f1f94d8797363088e1a2c4be~mv2_d_3889_2593_s_4_2.jpg", fp: "fp_0.44_0.46" },
      { id: "72c67e_178cffbd56074043bda942f4edaa48e0~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.47_0.42" },
      { id: "72c67e_1d22e4e277054946a8c1ba3caa014641~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.56_0.44" },
      { id: "72c67e_d07a371599804821a7dfe55ff7125204~mv2_d_2048_1367_s_2.jpg" },
      { id: "72c67e_86d25bf5cb124138b9fa8256a58f928a~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.22_0.36" },
      { id: "72c67e_13c740aa46514f58905517eaa75fff89~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.46_0.34" },
    ],
  },
  {
    slug: "live-at-the-battery",
    title: "Live! At The Battery",
    sector: "Entertainment",
    year: "The Battery Atlanta",
    services: ["Live Event Coverage", "Photo & Video", "Social Media Management"],
    summary:
      "Nightlife and event coverage at The Battery — crowd, room, and talent captured on the night and delivered while the room was still full.",
    link: "",
    images: [
      { id: "72c67e_7a14ec53486e4119af14bbd3342c27b6~mv2.jpg" },
      { id: "72c67e_d01f0483614f465bac99555ec9ec611d~mv2.jpg", fp: "fp_0.74_0.62" },
      { id: "72c67e_1f671f6839384f549c6e9e3148896994~mv2.jpg", fp: "fp_0.54_0.43" },
      { id: "72c67e_ee8641b52bfb4d75b106139e19cbfa68~mv2.jpg", fp: "fp_0.56_0.44" },
      { id: "72c67e_50c49be0ab7348b6b902e4c3898ed532~mv2.jpg", fp: "fp_0.52_0.12" },
      { id: "72c67e_e23d0900dfa840f5b6a3952dc763cede~mv2.jpg", fp: "fp_0.43_0.36" },
      { id: "72c67e_cc17a7f44b5d4c7591cdb97d92f79a18~mv2.jpg", fp: "fp_0.72_0.24" },
      { id: "72c67e_f9d0629c71f34038ba1e248970fea95d~mv2.jpg", fp: "fp_0.86_0.93" },
      { id: "72c67e_2d223576e10b44c2852fae9144c6a727~mv2.jpg", fp: "fp_0.79_0.41" },
    ],
  },
  {
    slug: "avery-northwinds",
    title: "Avery Northwinds",
    sector: "Multifamily",
    year: "Alpharetta",
    services: ["Professional Photography", "Marketing", "Social Media Management"],
    summary:
      "Interiors, amenities, and grounds for a Northwinds community — a full library the leasing team can pull from all year instead of reshooting every season.",
    link: "https://www.averynorthwinds.com",
    images: [
      { id: "72c67e_38600db3641d4117b043552dd0334114~mv2_d_2048_1360_s_2.jpg", fp: "fp_0.47_0.34" },
      { id: "72c67e_1cadfee04c53439faa5307ed9ccc19f7~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.67_0.37" },
      { id: "72c67e_483ac6efb683433c858de6c02bcaaae2~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.52_0.35" },
      { id: "72c67e_9e3c8fd22cba421c9cafe1e51a18c237~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.39_0.28" },
      { id: "72c67e_80c6bdd5c5ca46de968ad96205e752c5~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.45_0.42" },
      { id: "72c67e_91a12c7a5ff241598a9fdd1aa1198fa7~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.23_0.33" },
      { id: "72c67e_3a9a1be5b3af43c68c98af04518d221b~mv2_d_2048_1367_s_2.jpg", fp: "fp_0.42_0.58" },
      { id: "72c67e_57867798f6674e21bece293972654cc9~mv2_d_2048_1360_s_2.jpg", fp: "fp_0.24_0.15" },
      { id: "72c67e_670eabd40ae4457e886f33f5f2ea6750~mv2_d_2048_1360_s_2.jpg", fp: "fp_0.32_0.47" },
    ],
  },
  {
    // No photography on the old site for this one — renders as a text tile.
    // Drop images into the array below and it becomes a photo card automatically.
    slug: "precision-concrete",
    title: "Precision Concrete",
    sector: "Corporate",
    year: "Southeast",
    services: ["Web Design", "Marketing", "Photo & Video", "Social Media Management"],
    summary:
      "One of the largest full-service concrete construction companies in the Southeast, with a mission to meet and exceed client expectations and hold the highest standard of service in the trade.",
    link: "",
    images: [],
  },
  {
    slug: "diamond-kitchen-and-bath",
    title: "Diamond Kitchen & Bath Design",
    sector: "Development",
    year: "Atlanta",
    services: ["Web Design", "Marketing", "Photo & Video", "Social Media Management"],
    summary:
      "Turning a client's vision for a living space into the real thing — value-engineering products and construction against budget, preference, and need, detail by detail.",
    link: "",
    images: [],
  },
];

export const sectors = ["All", "Multifamily", "Entertainment", "Corporate", "Development"];

/* -------------------------------------------------------------------------- */
/*  TESTIMONIALS                                                               */
/* -------------------------------------------------------------------------- */

export const testimonials = [
  {
    quote:
      "Orion has played a vital role in the success of numerous field marketing events for Oakley across the Southeast. It's never a question of will we use Orion or not — they are one of the first calls we make before finalizing any marketing event.",
    name: "Eric Lassiter",
    company: "Oakley",
  },
  {
    quote:
      "Orion has been the most professional and creative media group we have ever used. They are able to create things I could not even imagine, and they have driven a lot of our business.",
    name: "Adam Sekulow",
    company: "The Driving Club",
  },
  {
    quote:
      "Such a pleasure working with a local, amazing company. Orion is the best option for all of your marketing and digital needs. Great folks and unmatched customer service.",
    name: "Juliana Ferrara",
    company: "Precision Concrete",
  },
];

/* -------------------------------------------------------------------------- */
/*  CLIENT LOGO STRIP                                                          */
/*  A few of these were unnamed on the old site — rename the `name` values as   */
/*  you identify them, it's only used for the alt text.                        */
/* -------------------------------------------------------------------------- */

export const clientLogos = [
  { name: "Oakley", src: logo("72c67e_7038d895d48b45848221c1b5f36ad390~mv2.png", 400, 200, "2000px-Oakley_logo_svg.png"), href: "" },
  { name: "Cortland at The Battery", src: logo("72c67e_f4be159b34a94608afed86caff99a4c3~mv2.png"), href: "https://www.cortlandatthebatteryatl.com" },
  { name: "Avery Northwinds", src: logo("72c67e_a37c17887004411a8810c46029f7bcde~mv2_d_2100_1500_s_2.png"), href: "https://www.averynorthwinds.com" },
  { name: "Atlanta Helicopters", src: logo("72c67e_70b45e1d2e4d4b6d8e4daad404ba4061~mv2.png"), href: "https://www.atlantaheli.com" },
  { name: "Big Sky", src: logo("72c67e_b807d90763ad4fcfbca44b55e88b96da~mv2.png"), href: "" },
  { name: "Cortland Decatur East", src: logo("72c67e_eb1c4785486d4426b9d5996996cc18a3~mv2.png"), href: "" },
  { name: "Society Boutique", src: logo("72c67e_49a17bc87f2041aba29bbfda096a9da2~mv2.png"), href: "https://www.instagram.com/societyboutique_" },
  { name: "Big Brothers Big Sisters", src: logo("72c67e_9759b01bdc4041359e0c8e271db8dcd4~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_92787ce99fad4ba5a62718b4f6dc7d31~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_73e8c4f7ace34a3aaa705a1c1bc8255e~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_3d4608e05b9948fc99e705b426c731e7~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_22402a4185b944fabe198e296df401a4~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_bf792f1b175e486e8b7ba423b1bdedb7~mv2.png"), href: "" },
  { name: "Client", src: logo("72c67e_b20290b6d5fd4f9d96e84caa35576630~mv2.png"), href: "" },
];

/* -------------------------------------------------------------------------- */
/*  HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

/** Cover image for a project card, or null for the typographic tile. */
export function coverFor(project, w = 1400, h = 900) {
  const first = project.images[0];
  return first ? img(first.id, w, h, first.fp) : null;
}

/** Full gallery URLs for a project detail page. */
export function galleryFor(project, w = 1400, h = 933) {
  return project.images.map((i) => img(i.id, w, h, i.fp));
}

export function projectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}
