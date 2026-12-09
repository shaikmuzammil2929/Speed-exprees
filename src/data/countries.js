export const COUNTRIES = [
  {
    name: 'USA',
    shortLabel: 'USA',
    slug: 'usa',
    code: 'US',
    transitTime: '4–7 Business Days (Express)',
    startingNote: 'Competitive per-kg slabs for 5kg, 10kg, 20kg+ boxes',
    description:
      'Door-to-door international courier and cargo service from Hyderabad to all 50 US states including New York, New Jersey, Texas, California, Illinois, and Washington.',
    popularItems: ['Homemade Pickles & Sweets', 'Spice Powders & Snacks', 'Sarees & Dresses', 'Books & Documents', 'Prescription Medicines'],
    customsTips:
      'Food items must be commercially or cleanly vacuum-packed with ingredient labels. Medicines require a valid doctor prescription and pharmacy bill.',
  },
  {
    name: 'UK',
    shortLabel: 'UK',
    slug: 'uk',
    code: 'GB',
    transitTime: '4–6 Business Days (Express)',
    startingNote: 'Special NRI student & family parcel rates',
    description:
      'Fast and affordable parcel delivery from Hyderabad to London, Manchester, Birmingham, Leeds, Edinburgh, and across the United Kingdom.',
    popularItems: ['University Documents & Books', 'Indian Snacks & Sweets', 'Ethnic Dresses & Sarees', 'Household Utensils'],
    customsTips:
      'UK customs requires accurate item descriptions and declared values. Dairy/meat-based food items are restricted under UK import rules.',
  },
  {
    name: 'Canada',
    shortLabel: 'CANADA',
    slug: 'canada',
    code: 'CA',
    transitTime: '5–8 Business Days (Express)',
    startingNote: 'Economical box rates for students & families',
    description:
      'Reliable air courier and cargo service to Toronto, Vancouver, Brampton, Mississauga, Calgary, Montreal, and all major Canadian cities.',
    popularItems: ['Winter & Ethnic Clothing', 'Pickles, Powders & Snacks', 'Academic Transcripts', 'Kitchen Utensils'],
    customsTips:
      'Ensure all food items are sealed and clearly labeled. Medicines for personal use require a valid prescription.',
  },
  {
    name: 'Germany',
    shortLabel: 'GERMANY',
    slug: 'germany',
    code: 'DE',
    transitTime: '5–7 Business Days (Express)',
    startingNote: 'EU-compliant customs packing & documentation',
    description:
      'Smooth international courier delivery from Hyderabad to Berlin, Munich, Frankfurt, Hamburg, Stuttgart, and across Germany.',
    popularItems: ['University & Job Documents', 'Books & Study Material', 'Dry Snacks & Spices', 'Dresses & Gift Items'],
    customsTips:
      'EU customs strictly enforces food and medicine import rules. Please consult our team before shipping food or medicinal items to Germany.',
  },
  {
    name: 'New Zealand',
    shortLabel: 'NEWZEALAND',
    slug: 'new-zealand',
    code: 'NZ',
    transitTime: '6–9 Business Days (Express)',
    startingNote: 'Biosecurity-compliant packing assistance',
    description:
      'Trusted courier service to Auckland, Wellington, Christchurch, Hamilton, and across New Zealand with careful biosecurity guidance.',
    popularItems: ['Dresses & Textiles', 'Books & Documents', 'Commercially Sealed Snacks', 'Household Goods'],
    customsTips:
      'New Zealand has strict MPI biosecurity regulations for food, seeds, and wooden items. Always verify items with our team prior to dispatch.',
  },
  {
    name: 'Australia',
    shortLabel: 'AUSTRALIA',
    slug: 'australia',
    code: 'AU',
    transitTime: '5–8 Business Days (Express)',
    startingNote: 'Lowest cost air parcel slabs to all Aussie cities',
    description:
      'Fast and safe international courier delivery to Sydney, Melbourne, Brisbane, Perth, Adelaide, and across Australia.',
    popularItems: ['Ethnic Wear & Sarees', 'Books & Documents', 'Sealed Sweets & Snacks', 'Utensils & Gifts'],
    customsTips:
      'Australian Border Force inspects food and plant-derived products closely. Commercially sealed and labeled items clear smoothly.',
  },
];

export function getCountryBySlug(slug) {
  return COUNTRIES.find((c) => c.slug === slug);
}
