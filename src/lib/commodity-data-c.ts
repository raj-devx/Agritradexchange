import type { CommodityDetail, CommodityDetailMap } from "./commodity-types";

type Seed = {
  slug: string;
  name: string;
  hi: string; // search phrase
  overview: [string, string];
  regions: string[];
  season: string;
  grades: string[];
  packaging: string[];
  uses: string[];
  qualityChecks: string[];
  tips: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

const PERISH_PACK = [
  "Ventilated plastic crates or cartons so air can move through the load",
  "Packed in the grower's or buyer's preferred unit; weights are agreed per order",
  "Labelled with variety, grade and packing date where the buyer asks for it",
];

const seeds: Seed[] = [
  {
    slug: "mango", name: "Mango", hi: "aam",
    overview: [
      "Mango (aam) is one of India's most widely grown fruits and is sold fresh, as pulp and as processed products. Gujarat is known for varieties such as Kesar, and other states supply Alphonso, Dasheri, Langra and Totapuri, each with its own taste, size and shelf life.",
      "For bulk buyers the key points are the variety, ripeness stage at dispatch, size grading and how far the fruit has to travel. Because mango is perishable, delivery windows and cold-chain are agreed per order.",
    ],
    regions: ["Gujarat (Saurashtra, Kesar belt around Junagadh and Talala)", "Maharashtra (Alphonso)", "Uttar Pradesh (Dasheri, Langra)", "Andhra Pradesh and Karnataka"],
    season: "Fresh mangoes arrive mainly from around March to June, depending on the variety and region.",
    grades: ["Variety (Kesar, Alphonso, Dasheri, Langra, Totapuri and others)", "Size grading by weight per fruit", "Ripeness stage at dispatch: raw, mature-green or ripe", "Surface quality: blemishes, sap burn and bruising"],
    packaging: PERISH_PACK,
    uses: ["Fresh table fruit", "Pulp and juice processing", "Pickles and dried products", "Export where the destination rules are met"],
    qualityChecks: ["Variety and size uniformity across the lot", "Ripeness stage matched to transit time", "Bruising, latex stains and fruit-fly damage", "Pesticide residue limits for the destination market"],
    tips: ["Buyers: confirm the ripening plan and transit time before the order, since mango ripens quickly.", "Farmers: harvest at the right maturity and handle gently to limit bruising.", "Agree grade and rejection terms in writing for large orders."],
    faqs: [
      { q: "Which mango varieties can I source through AgriTradeXchange?", a: "Common varieties such as Kesar, Alphonso, Dasheri and Langra are traded in India. Post a requirement with your variety and quantity and we will look for growers who can supply it in season." },
      { q: "When is mango available in bulk?", a: "Mainly from about March to June. Timing differs by variety and region." },
      { q: "How is perishable fruit delivery handled?", a: "Delivery windows and cold-chain needs are agreed per order between the buyer and our procurement team." },
    ],
    keywords: ["buy mango in bulk", "Kesar mango Gujarat", "mango suppliers India", "mango wholesale"],
  },
  {
    slug: "banana", name: "Banana", hi: "kela",
    overview: [
      "Banana (kela) is a year-round fruit crop in India, with Gujarat, Maharashtra, Tamil Nadu and Andhra Pradesh among the major growing states. Cavendish varieties such as G9 are common for fresh trade, and raw bananas are also sold for chips and cooking.",
      "Buyers usually specify variety, bunch or finger size, ripeness stage and packing. Farmers who harvest at the right maturity and handle bunches carefully get fewer rejections.",
    ],
    regions: ["Gujarat (Surat, Bharuch, Anand belts)", "Maharashtra (Jalgaon)", "Tamil Nadu", "Andhra Pradesh and Karnataka"],
    season: "Available through most of the year; supply peaks vary by region and planting cycle.",
    grades: ["Variety (Cavendish/G9, Robusta, raw cooking types)", "Finger length and girth", "Maturity at harvest", "Bunch condition and skin finish"],
    packaging: PERISH_PACK,
    uses: ["Fresh retail and wholesale", "Banana chips and processing", "Ripening-chamber trade", "Cooking varieties"],
    qualityChecks: ["Maturity and uniform finger size", "Skin blemishes, latex marks and bruising", "Neck rot and crown disease", "Ripening stage at delivery"],
    tips: ["Buyers: state the ripening stage you want on arrival.", "Farmers: avoid stacking bunches without padding.", "Agree transit time before dispatch."],
    faqs: [
      { q: "Can I buy raw and ripe banana in bulk?", a: "Yes. State whether you want green for ripening in your own chamber or already ripened fruit, along with your quantity and delivery location." },
      { q: "Which banana variety is most common?", a: "Cavendish types such as G9 are widely grown for fresh trade, alongside local and cooking varieties." },
    ],
    keywords: ["buy banana in bulk", "banana suppliers Gujarat", "G9 banana wholesale", "kela wholesale"],
  },
  {
    slug: "apple", name: "Apple", hi: "seb",
    overview: [
      "Apple (seb) in India is grown mainly in the hill states, and fresh fruit reaches plains markets through graded crates and cartons. Varieties such as Royal Delicious, Red Delicious and Gala are widely traded.",
      "Buyers focus on variety, size grade, colour, firmness and whether the fruit was stored in controlled atmosphere. Perishable delivery terms are agreed per order.",
    ],
    regions: ["Jammu & Kashmir", "Himachal Pradesh", "Uttarakhand"],
    season: "Fresh harvest generally runs from about August to November, with stored fruit sold later in the year.",
    grades: ["Variety (Royal Delicious, Red Delicious, Gala and others)", "Size grade by diameter", "Colour and firmness", "Fresh vs cold-stored"],
    packaging: ["Cartons or crates with trays or paper to limit bruising", "Graded by size before packing", "Labelled with variety and grade"],
    uses: ["Fresh retail", "Juice and processing", "Institutional and hotel supply"],
    qualityChecks: ["Size and colour uniformity", "Firmness and bruising", "Scab, rot and storage disorders", "Wax and residue rules where they apply"],
    tips: ["Buyers: ask whether the fruit is fresh harvest or from cold storage.", "Confirm carton weight and count per box.", "Plan transit so fruit arrives firm."],
    faqs: [
      { q: "Where does Indian apple come from?", a: "Mostly Jammu & Kashmir, Himachal Pradesh and Uttarakhand." },
      { q: "Can I request a specific size grade?", a: "Yes. Include the variety, size grade and quantity in your requirement." },
    ],
    keywords: ["buy apple in bulk India", "Kashmir apple suppliers", "apple wholesale", "seb bulk"],
  },
  {
    slug: "pomegranate", name: "Pomegranate", hi: "anar",
    overview: [
      "Pomegranate (anar) is a high-value fruit grown widely in Maharashtra, Gujarat, Karnataka and Rajasthan. The Bhagwa variety, with deep red arils and a thick skin that travels well, is a common choice for domestic and export trade.",
      "Buyers usually specify variety, size grade, skin colour and aril colour. Because skin blemishes affect price, careful harvest and sorting matter.",
    ],
    regions: ["Maharashtra (Solapur, Nashik belts)", "Gujarat (Kutch, Banaskantha)", "Karnataka", "Rajasthan"],
    season: "Harvests occur in more than one window in a year depending on region and crop cycle; supply is fairly continuous.",
    grades: ["Variety (Bhagwa is widely traded)", "Size grade by fruit weight", "Skin colour and finish", "Aril colour and sweetness"],
    packaging: PERISH_PACK,
    uses: ["Fresh fruit", "Juice and aril extraction", "Export where requirements are met"],
    qualityChecks: ["Size and skin uniformity", "Cracks, sunburn and spots", "Aril colour on sample cuts", "Residue limits for destination markets"],
    tips: ["Buyers: agree grade and blemish tolerance before dispatch.", "Farmers: sort and pack by size to earn better rates.", "Handle carefully; bruising shows quickly."],
    faqs: [
      { q: "Which pomegranate variety is most traded?", a: "Bhagwa is widely traded for its colour and shelf life, though other varieties are also available." },
      { q: "Can pomegranate be sourced for export?", a: "Export depends on destination requirements and compliance. Share your needs and our team will advise." },
    ],
    keywords: ["buy pomegranate in bulk", "Bhagwa pomegranate suppliers", "anar wholesale India"],
  },
  {
    slug: "grapes", name: "Grapes", hi: "angur",
    overview: [
      "Grapes (angur) are grown mainly in Maharashtra and Karnataka, with table varieties such as Thompson Seedless and Sonaka and wine or raisin varieties grown elsewhere. Fresh table grapes are sold in cartons or crates.",
      "Buyers specify variety, berry size, colour and sugar level. Fruit is highly perishable, so cold-chain and delivery windows are agreed per order.",
    ],
    regions: ["Maharashtra (Nashik, Sangli)", "Karnataka", "Andhra Pradesh and Telangana"],
    season: "Table-grape harvest generally runs from about January to April, depending on region.",
    grades: ["Variety (Thompson Seedless, Sonaka, Sharad and others)", "Berry size and bunch weight", "Colour and sugar level", "Table vs raisin use"],
    packaging: ["Cartons or punnets with ventilation and padding", "Graded by berry size", "Labelled with variety and pack weight"],
    uses: ["Fresh table grapes", "Raisin making", "Juice and wine", "Export where permitted"],
    qualityChecks: ["Berry size and colour uniformity", "Shatter and cracked berries", "Mould and rot", "Residue limits for the market"],
    tips: ["Buyers: specify cold-chain needs up front.", "Farmers: harvest at the sugar level your buyer wants.", "Pack carefully, since grapes bruise easily."],
    faqs: [
      { q: "When are fresh grapes available?", a: "Mostly from about January to April, depending on the region." },
      { q: "Can I order for raisin making?", a: "Yes, mention the use in your requirement so we match the right variety." },
    ],
    keywords: ["buy grapes in bulk India", "Thompson seedless suppliers", "table grapes wholesale"],
  },
  {
    slug: "orange", name: "Orange", hi: "santra",
    overview: [
      "Orange (santra) in India includes Nagpur mandarin and Kinnow, grown across Maharashtra, Punjab, Rajasthan and Madhya Pradesh. They are sold fresh and used for juice.",
      "Buyers specify variety, size grade, colour and juice content. Careful picking and sorting reduce rejections.",
    ],
    regions: ["Maharashtra (Nagpur, Amravati)", "Punjab and Rajasthan (Kinnow)", "Madhya Pradesh"],
    season: "Harvest generally runs from about November to February depending on variety and region.",
    grades: ["Variety (Nagpur mandarin, Kinnow, sweet orange)", "Size grade", "Skin colour and finish", "Juice content"],
    packaging: PERISH_PACK,
    uses: ["Fresh fruit", "Juice and concentrate", "Peel and by-products"],
    qualityChecks: ["Size and colour uniformity", "Skin blemishes and rot", "Juice and sweetness", "Residue limits"],
    tips: ["Buyers: name the variety and size grade.", "Farmers: pick at proper maturity.", "Keep fruit shaded and ventilated in transit."],
    faqs: [
      { q: "Which orange varieties are common in India?", a: "Nagpur mandarin and Kinnow are widely traded, along with sweet orange types." },
      { q: "Can I buy for juice processing?", a: "Yes. State juice-grade needs and quantity in your requirement." },
    ],
    keywords: ["buy orange in bulk India", "Nagpur orange suppliers", "Kinnow wholesale"],
  },
  {
    slug: "onion", name: "Onion", hi: "pyaz",
    overview: [
      "Onion (dungli/pyaz) is a staple vegetable grown across India, with Maharashtra, Gujarat (Bhavnagar, Mahuva), Madhya Pradesh and Karnataka among the major producers. Red, white and yellow types are traded, and prices can move sharply with supply.",
      "Bulk buyers specify colour, size grade (for example 40–60 mm), dryness and storage quality. Properly cured onions store and travel better.",
    ],
    regions: ["Maharashtra (Nashik, Lasalgaon)", "Gujarat (Bhavnagar, Mahuva)", "Madhya Pradesh", "Karnataka and Rajasthan"],
    season: "Arrives through the year from several crops; the main rabi crop reaches markets from roughly March onward.",
    grades: ["Colour: red, white or yellow", "Size grade by diameter", "Dryness and curing", "Fresh vs stored"],
    packaging: ["Mesh or jute bags, commonly 25 to 50 kg", "Well ventilated to prevent heating", "Graded by size"],
    uses: ["Household and retail", "Food processing and dehydration", "Export where policy permits"],
    qualityChecks: ["Size and colour uniformity", "Neck dryness and curing", "Sprouting, rot and black mould", "Skin quality"],
    tips: ["Buyers: ask about curing and storage history.", "Farmers: cure properly before sale to avoid rot.", "Check current export and stock policy before planning trade."],
    faqs: [
      { q: "What size grades are traded?", a: "Common grades are by diameter, such as 40–60 mm. Agree the range in your requirement." },
      { q: "Where can I see current onion rates?", a: "See Market insights for mandi prices, and post a requirement for a quote." },
    ],
    keywords: ["buy onion in bulk India", "onion suppliers Gujarat", "Mahuva onion wholesale", "pyaz bulk"],
  },
  {
    slug: "tomato", name: "Tomato", hi: "tamatar",
    overview: [
      "Tomato (tamatar) is grown nearly year-round in India, with hybrid varieties for fresh markets and others for processing into puree, ketchup and paste. Prices swing widely with weather and arrivals.",
      "Buyers specify variety, firmness, colour stage and size. As tomato is delicate and perishable, short transit and careful packing are key.",
    ],
    regions: ["Karnataka and Andhra Pradesh", "Maharashtra", "Gujarat", "Madhya Pradesh and Himachal Pradesh"],
    season: "Available through the year from different regions; supply and price vary by season.",
    grades: ["Hybrid vs processing varieties", "Colour stage: green, turning or red", "Size and firmness", "Surface finish"],
    packaging: ["Crates (commonly plastic) with limited stacking", "Packed to avoid crushing", "Graded by size and ripeness"],
    uses: ["Fresh retail and wholesale", "Puree, paste and ketchup", "Restaurant and institutional supply"],
    qualityChecks: ["Firmness and colour stage", "Cracks, rot and blemishes", "Size uniformity", "Ripeness at delivery"],
    tips: ["Buyers: say if you need firm fruit for travel or ripe fruit for immediate use.", "Farmers: harvest at the stage the buyer wants.", "Avoid deep stacking in crates."],
    faqs: [
      { q: "Do you supply tomatoes for processing?", a: "Mention processing use in your requirement so we match suitable varieties." },
      { q: "Why do tomato prices change so much?", a: "Perishability and weather-driven arrivals cause sharp swings. A requirement with flexible dates often gets better offers." },
    ],
    keywords: ["buy tomato in bulk", "tomato suppliers India", "tamatar wholesale"],
  },
  {
    slug: "potato", name: "Potato", hi: "batata",
    overview: [
      "Potato (batata) is grown mainly in Uttar Pradesh, West Bengal, Bihar, Punjab and Gujarat (Deesa and Banaskantha belt). It is sold as table potato, for chips and French fries, and as seed.",
      "Buyers specify variety, size grade, dry matter for processing and whether stock comes from cold storage. Gujarat's processing-grade potato supplies chip and fry makers.",
    ],
    regions: ["Uttar Pradesh", "West Bengal", "Gujarat (Deesa, Banaskantha)", "Punjab and Bihar"],
    season: "The main crop is generally harvested from about February to March, with stored potato sold through the rest of the year.",
    grades: ["Variety (table, chipping, fry types)", "Size grade", "Dry matter and sugar for processing", "Fresh vs cold-stored"],
    packaging: ["Jute or poly-woven bags, commonly 50 kg", "Graded and cleaned of soil", "Labelled with variety where required"],
    uses: ["Household and retail", "Chips, fries and flakes", "Seed potato"],
    qualityChecks: ["Size, skin and shape", "Greening, sprouting and rot", "Dry matter for processors", "Soil and foreign matter"],
    tips: ["Processors: share dry matter and sugar specs up front.", "Farmers: cure and grade before sale.", "Store in a cool, dark, ventilated place."],
    faqs: [
      { q: "Can I buy potato for chips or fries?", a: "Yes. Specify processing grade, size and dry matter in your requirement." },
      { q: "Is cold-stored potato available?", a: "Stored stock is sold through the off-season; ask in your requirement." },
    ],
    keywords: ["buy potato in bulk India", "Deesa potato suppliers", "potato wholesale Gujarat", "chipping potato"],
  },
  {
    slug: "green-chilli", name: "Green Chilli", hi: "hari mirch",
    overview: [
      "Green chilli (lila marcha) is a high-demand vegetable-spice grown in Gujarat, Andhra Pradesh, Karnataka, Maharashtra and Uttar Pradesh. Pungency, length and colour vary by variety.",
      "Buyers specify variety, length, pungency level and freshness. It is perishable, so quick dispatch and packing in ventilated crates matter.",
    ],
    regions: ["Gujarat", "Andhra Pradesh and Telangana", "Karnataka", "Maharashtra and Uttar Pradesh"],
    season: "Available through most of the year; supply peaks differ by region.",
    grades: ["Variety and pungency", "Length and thickness", "Colour: bright green, no yellowing", "Stem and freshness"],
    packaging: ["Ventilated crates or net bags", "Packed cool and dry to limit heating", "Graded by length"],
    uses: ["Fresh retail and hotels", "Pickles and pastes", "Dehydration and processing", "Export where permitted"],
    qualityChecks: ["Freshness and colour", "Length uniformity", "Rot, blemishes and wilting", "Residue limits"],
    tips: ["Buyers: say which pungency level you need.", "Farmers: pick regularly and avoid heaping.", "Keep cool and ship quickly."],
    faqs: [
      { q: "Can I request a specific pungency?", a: "Yes, mention the variety or pungency level when you post your requirement." },
      { q: "How is green chilli packed?", a: "Usually in ventilated crates or net bags to prevent heating." },
    ],
    keywords: ["buy green chilli in bulk", "green chilli suppliers India", "hari mirch wholesale"],
  },
  {
    slug: "cauliflower", name: "Cauliflower", hi: "phoolgobi",
    overview: [
      "Cauliflower (fulkobi) is a cool-season vegetable grown across India, with Uttar Pradesh, Bihar, West Bengal, Haryana and Gujarat among the producers. It is sold fresh by head size and quality.",
      "Buyers specify head size, curd colour and compactness. It is perishable, so quick, cool transit and gentle packing are important.",
    ],
    regions: ["Uttar Pradesh and Bihar", "West Bengal", "Haryana and Punjab", "Gujarat"],
    season: "Mostly a winter crop, with supply typically from about October to March.",
    grades: ["Head size", "Curd colour (white to creamy)", "Compactness", "Leaf trimming"],
    packaging: ["Crates or bags with leaf wrap", "Graded by head size", "Packed to avoid crushing"],
    uses: ["Fresh retail and hotels", "Frozen and processed", "Institutional supply"],
    qualityChecks: ["Curd colour and compactness", "Browning, black spots and rot", "Head size uniformity", "Freshness of leaves"],
    tips: ["Buyers: specify head size and trimming.", "Farmers: harvest at the right curd stage.", "Keep cool and ship quickly."],
    faqs: [
      { q: "When is cauliflower in season?", a: "Mainly winter, roughly October to March." },
      { q: "Can I order trimmed heads?", a: "Yes, mention your trimming and size needs in your requirement." },
    ],
    keywords: ["buy cauliflower in bulk", "cauliflower suppliers India", "fulkobi wholesale"],
  },
  {
    slug: "okra", name: "Okra (Bhindi)", hi: "bhindi",
    overview: [
      "Okra (bhindi) is a warm-season vegetable grown widely in Gujarat, Maharashtra, Andhra Pradesh, Karnataka and Uttar Pradesh. Tender, green, uniformly sized pods fetch the best prices.",
      "Buyers specify pod length, tenderness and colour. It is perishable and quickly loses quality, so frequent picking and fast dispatch are key.",
    ],
    regions: ["Gujarat", "Maharashtra", "Andhra Pradesh and Karnataka", "Uttar Pradesh"],
    season: "Mainly summer and monsoon crops, with supply varying by region.",
    grades: ["Pod length and thickness", "Tenderness", "Colour: fresh green", "Freedom from fibre and damage"],
    packaging: ["Ventilated crates or net bags", "Packed cool and dry", "Graded by length"],
    uses: ["Fresh retail and hotels", "Frozen and dehydrated", "Export in some cases"],
    qualityChecks: ["Tenderness and snap", "Colour and freshness", "Insect damage and blemishes", "Length uniformity"],
    tips: ["Buyers: specify pod length and delivery time.", "Farmers: pick often; overgrown pods turn fibrous.", "Keep cool and ship quickly."],
    faqs: [
      { q: "Can I order okra for frozen processing?", a: "Yes, mention the use and pod size so we match suitable growers." },
      { q: "How should okra be packed?", a: "In ventilated crates or net bags to prevent heating." },
    ],
    keywords: ["buy okra in bulk", "bhindi suppliers India", "okra wholesale Gujarat"],
  },
];

export const DETAILS_C: CommodityDetailMap = Object.fromEntries(
  seeds.map((s) => {
    const d: CommodityDetail = {
      slug: s.slug,
      metaTitle: `Buy ${s.name.replace(/ \(.*\)/, "")} in Bulk from India | Sourcing Guide`,
      metaDescription: `Sourcing guide to ${s.name.replace(/ \(.*\)/, "").toLowerCase()} (${s.hi}) in India: regions, season, grades, packing and quality checks for bulk buyers and farmers.`,
      keywords: s.keywords,
      overview: s.overview,
      regions: s.regions,
      season: s.season,
      grades: s.grades,
      packaging: s.packaging,
      uses: s.uses,
      qualityChecks: s.qualityChecks,
      tips: s.tips,
      faqs: s.faqs,
    };
    return [s.slug, d];
  }),
);
