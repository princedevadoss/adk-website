// Commodity portfolio content, ported from the Stitch design.
// `image` URLs are the original placeholder/product shots from the design.

export const commodities = [
  {
    slug: 'cpko',
    code: 'CPKO',
    name: 'Crude Palm Kernel Oil',
    tagline: 'Crude Palm Kernel Oil. High-grade industrial base.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDhuDWoSvujPeiSxP0Bvaci1DxJeBo6hIK2GMr4gKUrYWudk8y_A0oausqEIY4ZYhY4mZ1IAfSvp-siJl1qAJRdN5PBQr83OOBTYvUvtc8wByho1DwXbU1J4pcd9pAtfacY0RTAH9o0-hnBoJWwzfeuOQtmrnSLd6g2A1JVDw0DBQ8csAzhrmlvoFJNTQrFuJ5DiSllai8GsSjo3bfYp59-JKPh2ky4y_xIHusPBLfiyvPAT5p3-u24oOPNkuak-2xIV00tSMjJNjWF',
    description:
      'Extracted from the kernel of the oil palm fruit, our premium Crude Palm Kernel Oil is a critical industrial commodity known for its high lauric acid content, essential for oleochemical manufacturing and high-grade soap production.',
    specs: [
      { parameter: 'Free Fatty Acid (as Lauric)', value: '5.0% Max', method: 'AOCS Ca 5a-40' },
      { parameter: 'Moisture & Impurities', value: '0.5% Max', method: 'AOCS Ca 2c-25' },
      { parameter: 'Iodine Value', value: '19 Max', method: 'AOCS Cd 1-25' },
      { parameter: 'Color (5 1/4" Lovibond)', value: '4.0R / 40Y Max', method: 'AOCS Cc 13b-45' },
    ],
    applications: [
      { icon: 'soap', title: 'Oleochemicals', detail: 'Base for fatty alcohols and acids.' },
      { icon: 'cleaning_services', title: 'Surfactants', detail: 'High foaming properties for detergents.' },
      { icon: 'precision_manufacturing', title: 'Industrial Lubricants', detail: 'Component in specialized industrial oils.' },
    ],
  },
  {
    slug: 'csfo',
    code: 'CSFO',
    name: 'Crude Sunflower Oil',
    tagline: 'Crude Sunflower Oil. Premium nutritional standard.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJGsCPJxS7n79a-L9hjEOYX9_g1AgjWuj35UnIlrPe_YiHntASq_rGtGEpsZUmorS8-adf0cp8ajp4xa4Vd491C-2ebikqOFzzFyA9b7wmioxZMargPHJX4rBhU4u_hSwpMZWOQH9ycKe0-2XNmkxQZYBqPTorNpFrkEmfKpgnDWe8vpvB7RqH0q-eGxEWsghssNr5dYk668eDCnBqCq4XYdpxO-UHMcL-5fLdd94SUVM6Y6yoAMMn_3nQmxR276MCFAH6G1D-HXVl',
    description:
      'Cold-pressed from premium sunflower seeds, our Crude Sunflower Oil delivers a high content of unsaturated fats and vitamin E, making it a benchmark nutritional and food-grade commodity for refining and edible applications.',
    specs: [
      { parameter: 'Free Fatty Acid (as Oleic)', value: '2.0% Max', method: 'AOCS Ca 5a-40' },
      { parameter: 'Moisture & Impurities', value: '0.2% Max', method: 'AOCS Ca 2c-25' },
      { parameter: 'Iodine Value', value: '118–141', method: 'AOCS Cd 1-25' },
      { parameter: 'Color (5 1/4" Lovibond)', value: '3.0R Max', method: 'AOCS Cc 13b-45' },
    ],
    applications: [
      { icon: 'restaurant', title: 'Edible Refining', detail: 'Feedstock for refined cooking oils.' },
      { icon: 'spa', title: 'Cosmetics', detail: 'Emollient base for skincare formulations.' },
      { icon: 'bolt', title: 'Biofuel', detail: 'Renewable feedstock for biodiesel.' },
    ],
  },
  {
    slug: 'rbd',
    code: 'RBD',
    name: 'RBD Palm Olein',
    tagline: 'Refined Bleached Deodorized. Ultimate purity.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRyxGhk7ivBIzBJBdQBpnx0n8HgX4YotT5qLKDh0_QFh81cuiCHggf9cNz_ZM8YZXMVeDV7y3H22hMGsJhDh-aQ43jCxWcvkZXEoxHLoU_QGTZC4VkayyM6E6rfjzyt6JIO_ahYnJasfFvN99J438m5yRGZMmaOgiY4uLQjKQ7-pOT7hpvY2Jj_7VIkNf_vAZr5cprqcIg0_u1qydDEFB6HKpmwrOTyjtciBzaqgxkyiXkrGe30yGZAG4EHHC9Z7G9G_GtfBOmp_1C',
    description:
      'Refined, Bleached, and Deodorized palm olein represents the pinnacle of purity in our portfolio. Strikingly clear and luminous, it is the institutional standard for premium cooking oils and food manufacturing.',
    specs: [
      { parameter: 'Free Fatty Acid (as Palmitic)', value: '0.1% Max', method: 'AOCS Ca 5a-40' },
      { parameter: 'Moisture & Impurities', value: '0.1% Max', method: 'AOCS Ca 2c-25' },
      { parameter: 'Iodine Value', value: '56 Min', method: 'AOCS Cd 1-25' },
      { parameter: 'Color (5 1/4" Lovibond)', value: '3.0R Max', method: 'AOCS Cc 13b-45' },
    ],
    applications: [
      { icon: 'restaurant', title: 'Cooking Oil', detail: 'Premium retail and food-service grade.' },
      { icon: 'bakery_dining', title: 'Food Manufacturing', detail: 'Frying and bakery applications.' },
      { icon: 'blender', title: 'Margarine & Shortening', detail: 'Base fat for spreads and blends.' },
    ],
  },
  {
    slug: 'rpko',
    code: 'RPKO',
    name: 'Refined Palm Kernel Oil',
    tagline: 'Refined Palm Kernel Oil. Technical grade excellence.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcOjSHEN_Q_gsnPpqBRh7WQzIAe10B60HeK1TUds4kpPAva_nGlMlv_4S4S6gUQOjtkmfPuqGnZdAKlC_vZXxmJ12p1jWOMfqUW1GZRz6Qxsur764FYKCw7yS9hv2N3qcRsfJlrKu2ySB_QUlPFck4qZqd8lM_IfYwoTB96LGb8z_GOtGJpLNHpsnkb0CNCh_h9bFMp6rXWemxwz8IaEpnprZt8WqqGjJz3HvX1UGKnGy2JTweBZbpvLUFLKwUIOWhQczyWjoaCpXO',
    description:
      'Refined Palm Kernel Oil offers technical-grade excellence with a clean, neutral profile. Streamlined for industrial use, it serves as a reliable raw material for confectionery fats and oleochemical processing.',
    specs: [
      { parameter: 'Free Fatty Acid (as Lauric)', value: '0.1% Max', method: 'AOCS Ca 5a-40' },
      { parameter: 'Moisture & Impurities', value: '0.1% Max', method: 'AOCS Ca 2c-25' },
      { parameter: 'Iodine Value', value: '19 Max', method: 'AOCS Cd 1-25' },
      { parameter: 'Color (5 1/4" Lovibond)', value: '1.5R Max', method: 'AOCS Cc 13b-45' },
    ],
    applications: [
      { icon: 'cookie', title: 'Confectionery Fats', detail: 'Cocoa butter substitutes and coatings.' },
      { icon: 'soap', title: 'Oleochemicals', detail: 'Refined base for personal care products.' },
      { icon: 'icecream', title: 'Dairy Alternatives', detail: 'Fat phase for non-dairy creamers.' },
    ],
  },
  {
    slug: 'soya',
    code: 'Soya',
    name: 'Premium Grade Soybeans',
    tagline: 'Premium Grade Soybeans. Global benchmark quality.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCAFjuEdI3hg_azVQo_B9u73YFc14jXYRNz6pkTZnhGRGmtrPOGQRqvzcr31hK4jphfyD3pBstl4b8klJ4XoKhC2UbXc0t8qzBs8e2KaNwUsUjaomKvT44mLSqEkpBVQNbwfxqE1CQAc_OpLAzAKaofIHUj819NMoDr7mZNDkT_hS2gWDOikMSLvXXCZ7jTLwRxddr_Pc2CiXPm6KyoSzN8QXP21kBKje5Tb8HA-rDk-y56RFEoqFk40Uw5xxTZjCOfC3ZBUfehvpBy',
    description:
      'Our premium grade soybeans are uniformly sized, expertly cleaned, and traceable to verified origins. A global benchmark commodity for crushing, protein meal, and edible oil extraction.',
    specs: [
      { parameter: 'Protein Content', value: '36% Min', method: 'ISO 5983' },
      { parameter: 'Moisture', value: '13% Max', method: 'ISO 665' },
      { parameter: 'Foreign Matter', value: '2% Max', method: 'GAFTA 124' },
      { parameter: 'Oil Content', value: '18% Min', method: 'ISO 659' },
    ],
    applications: [
      { icon: 'agriculture', title: 'Crushing & Meal', detail: 'Protein meal for animal feed.' },
      { icon: 'water_drop', title: 'Oil Extraction', detail: 'Feedstock for crude soybean oil.' },
      { icon: 'nutrition', title: 'Food Protein', detail: 'Base for soy protein isolates.' },
    ],
  },
  {
    slug: 'pulses',
    code: 'Pulses',
    name: 'Mixed Agricultural Pulses',
    tagline: 'Mixed Agricultural Pulses. Verified origin standards.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxa9hGel0M7ltAcpoXi4itRpa6cwdRn8dD1RPvKI50suPRolksE8cKoJvtUlJb99Iko8dttd1ZUTgfzdDVWduyYgWfdhiwG_R6xEXDcIfYlpUJJhKV7GQ1zLw3wWCbl56leo7LjTurk9YTVsGIFiq-wMvzS1-bM9NlDObjWptE0M7D5jyPfoW29eC5q2RfHaHbeLc0Tfxn1MT45_gLhCccZMcTLkAltINbFeyl_EQ7EiydrrmhS7v4AC9gGJuq_qEQvZdIz7YjiPvi',
    description:
      'A diverse portfolio of high-quality agricultural pulses and lentils, sourced to verified origin standards. Structured grading and crisp quality control make these a dependable staple commodity.',
    specs: [
      { parameter: 'Purity', value: '99% Min', method: 'GAFTA 124' },
      { parameter: 'Moisture', value: '14% Max', method: 'ISO 665' },
      { parameter: 'Foreign Matter', value: '1% Max', method: 'GAFTA 124' },
      { parameter: 'Damaged Grains', value: '2% Max', method: 'GAFTA 124' },
    ],
    applications: [
      { icon: 'restaurant', title: 'Human Consumption', detail: 'Retail and food-service staple grades.' },
      { icon: 'agriculture', title: 'Seed Stock', detail: 'Certified seed for cultivation.' },
      { icon: 'nutrition', title: 'Plant Protein', detail: 'Base for protein flour and isolates.' },
    ],
  },
]

export const stats = [
  { icon: 'history', value: '25+', label: 'Years Experience' },
  { icon: 'monitoring', value: '$5B+', label: 'Annual Volume' },
  { icon: 'language', value: '50+', label: 'Countries Active' },
  { icon: 'verified', value: '99%', label: 'Execution Rate' },
]

export function getCommodity(slug) {
  return commodities.find((c) => c.slug === slug)
}
