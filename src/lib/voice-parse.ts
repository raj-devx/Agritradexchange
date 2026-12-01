import { CATEGORIES } from "./commodities";

export type VoiceLang = "en" | "hi" | "gu";

export type VoiceParsed = {
  fullName?: string;
  mobile?: string;
  state?: string;
  district?: string;
  village?: string;
  cropCategory?: string;
  cropName?: string;
  expectedQuantity?: number;
  unit?: "kg" | "quintal" | "tonne";
  preferredLanguage?: "Gujarati" | "Hindi" | "English";
};

const GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";
const HI_DIGITS = "०१२३४५६७८९";

/** Make spelling variants comparable: drop bindu/anusvara, unify long/short vowel signs. */
function foldToken(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ઁંँं़]/g, "")
    .replace(/ૂ/g, "ુ")
    .replace(/ી/g, "િ")
    .replace(/ी/g, "ि")
    .replace(/ू/g, "ु");
}

function normalize(text: string): string {
  let s = text.normalize("NFC");
  s = s.replace(/[૦-૯]/g, (c) => String(GU_DIGITS.indexOf(c)));
  s = s.replace(/[०-९]/g, (c) => String(HI_DIGITS.indexOf(c)));
  s = s.replace(/(\d),(?=\d{3}\b)/g, "$1");
  s = s.replace(/(?<!\d)\.|\.(?!\d)/g, " ");
  s = s.replace(/[,।!?;:'"“”()\-–]/g, " ");
  return s.replace(/\s+/g, " ").trim();
}

const UNIT_WORDS: Record<"kg" | "quintal" | "tonne", string[]> = {
  quintal: ["quintal", "quintals", "kwintal", "ક્વિન્ટલ", "કવિન્ટલ", "ક્વિટલ", "ક્વિન્ટલે", "क्विंटल", "क्विन्टल", "कुंतल", "क्वीन्टल"],
  kg: ["kg", "kgs", "kilo", "kilos", "kilogram", "kilograms", "કિલો", "કિલોગ્રામ", "કિગ્રા", "કીલો", "किलो", "किलोग्राम", "केजी"],
  tonne: ["ton", "tons", "tonne", "tonnes", "ટન", "टन"],
};

const UNIT_LOOKUP = new Map<string, "kg" | "quintal" | "tonne">();
for (const [unit, words] of Object.entries(UNIT_WORDS)) {
  for (const w of words) UNIT_LOOKUP.set(foldToken(w), unit as "kg" | "quintal" | "tonne");
}

const EXTRA_CROP_ALIASES: Record<string, string[]> = {
  Groundnut: ["મગફળી", "શીંગ", "સીંગ", "શિંગ", "singdana", "mungfali", "मूंगफली", "मुंगफली"],
  "Cumin (Jeera)": ["જીરું", "જીરા", "जीरा", "jeera", "jira", "cumin"],
  "Raw Cotton": ["કપાસ", "कपास", "kapas", "cotton"],
  Wheat: ["ઘઉં", "ઘઉ", "गेहूं", "गेहूँ", "gehu", "gehun"],
  "Red Chilli": ["મરચું", "મરચાં", "લાલ મરચું", "मिर्च", "लाल मिर्च", "mirch", "chilli", "chili"],
  Turmeric: ["હળદર", "हल्दी", "haldi"],
  Coriander: ["ધાણા", "धनिया", "dhana", "dhaniya"],
  "Chana (Chickpea)": ["ચણા", "चना", "chana"],
  "Toor (Pigeon Pea)": ["તુવેર", "તુવર", "तुअर", "अरहर", "toor", "tuver", "tur"],
  Moong: ["મગ", "મૂંગ", "मूंग", "mung"],
  Urad: ["અડદ", "उड़द", "उडद", "adad"],
  "Sesame Seed": ["તલ", "तिल", "til", "sesame"],
  "Mustard Seed": ["રાઈ", "સરસવ", "सरसों", "सरसो", "rai", "sarso", "mustard"],
  "Maize (Corn)": ["મકાઈ", "मक्का", "makai", "makka"],
  "Bajra (Pearl Millet)": ["બાજરી", "बाजरा", "bajri", "bajra"],
  "Jowar (Sorghum)": ["જુવાર", "ज्वार", "juwar", "jowar"],
  Jaggery: ["ગોળ", "गुड़", "gud", "gol"],
  Soybean: ["સોયાબીન", "सोयाबीन"],
  "Castor Seed": ["એરંડા", "એરંડી", "एरंडी", "arenda", "erenda", "castor"],
  "Fennel (Saunf)": ["વરીયાળી", "सौंफ", "saunf", "variyali"],
  "Fenugreek (Methi)": ["મેથી", "मेथी", "methi"],
  Cardamom: ["એલચી", "इलायची", "elaichi"],
  Cottonseed: ["કપાસિયા", "કપાસ બીજ", "बिनौला"],
  "Raw Tobacco (FCV)": ["તમાકુ", "તમાકું", "तंबाकू", "tobacco"],
  "Basmati Rice": ["બાસમતી", "बासमती", "basmati"],
};

type CropAlias = { tokens: string[]; category: string; name: string };

function stripParens(s: string): string {
  return s.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

function buildCropAliases(): CropAlias[] {
  const out: CropAlias[] = [];
  const add = (alias: string, category: string, name: string) => {
    const tokens = normalize(alias).split(" ").map(foldToken).filter(Boolean);
    if (tokens.length) out.push({ tokens, category, name });
  };
  for (const cat of CATEGORIES) {
    for (const crop of cat.crops) {
      const name = stripParens(crop.en);
      add(name, cat.key, name);
      const inner = crop.en.match(/\((.*?)\)/)?.[1];
      if (inner && !/domestic|FCV/i.test(inner)) add(inner, cat.key, name);
      for (const g of crop.gu.split("/")) add(g, cat.key, name);
      for (const extra of EXTRA_CROP_ALIASES[crop.en] ?? EXTRA_CROP_ALIASES[name] ?? []) add(extra, cat.key, name);
    }
  }
  return out.sort((a, b) => b.tokens.join(" ").length - a.tokens.join(" ").length);
}

const CROP_ALIASES = buildCropAliases();

const GUJARAT_DISTRICTS: Record<string, string[]> = {
  Ahmedabad: ["અમદાવાદ", "अहमदाबाद"],
  Amreli: ["અમરેલી", "अमरेली"],
  Anand: ["આણંદ", "आणंद"],
  Aravalli: ["અરવલ્લી", "अरवल्ली"],
  Banaskantha: ["બનાસકાંઠા", "बनासकांठा"],
  Bharuch: ["ભરૂચ", "भरूच"],
  Bhavnagar: ["ભાવનગર", "भावनगर"],
  Botad: ["બોટાદ", "बोटाद"],
  "Chhota Udaipur": ["છોટા ઉદેપુર", "छोटा उदयपुर"],
  Dahod: ["દાહોદ", "दाहोद"],
  Dang: ["ડાંગ", "डांग"],
  "Devbhoomi Dwarka": ["દેવભૂમિ દ્વારકા", "द्वारका", "dwarka"],
  Gandhinagar: ["ગાંધીનગર", "गांधीनगर"],
  "Gir Somnath": ["ગીર સોમનાથ", "गिर सोमनाथ"],
  Jamnagar: ["જામનગર", "जामनगर"],
  Junagadh: ["જૂનાગઢ", "જુનાગઢ", "जूनागढ़", "जूनागढ"],
  Kheda: ["ખેડા", "खेड़ा"],
  Kutch: ["કચ્છ", "कच्छ", "kachchh", "kachh"],
  Mahisagar: ["મહીસાગર", "महिसागर"],
  Mehsana: ["મહેસાણા", "मेहसाणा", "mahesana", "mehsana"],
  Morbi: ["મોરબી", "मोरबी"],
  Narmada: ["નર્મદા", "नर्मदा"],
  Navsari: ["નવસારી", "नवसारी"],
  Panchmahal: ["પંચમહાલ", "पंचमहल", "panchmahals"],
  Patan: ["પાટણ", "पाटन"],
  Porbandar: ["પોરબંદર", "पोरबंदर"],
  Rajkot: ["રાજકોટ", "राजकोट"],
  Sabarkantha: ["સાબરકાંઠા", "साबरकांठा"],
  Surat: ["સુરત", "सूरत"],
  Surendranagar: ["સુરેન્દ્રનગર", "सुरेंद्रनगर"],
  Tapi: ["તાપી", "तापी"],
  Vadodara: ["વડોદરા", "वडोदरा", "baroda"],
  Valsad: ["વલસાડ", "वलसाड"],
};

const STATE_ALIASES: Record<string, string[]> = {
  Gujarat: ["gujarat", "ગુજરાત", "गुजरात"],
  Rajasthan: ["rajasthan", "રાજસ્થાન", "राजस्थान"],
  Maharashtra: ["maharashtra", "મહારાષ્ટ્ર", "महाराष्ट्र"],
  "Madhya Pradesh": ["madhya pradesh", "મધ્ય પ્રદેશ", "मध्य प्रदेश"],
  Punjab: ["punjab", "પંજાબ", "पंजाब"],
  Haryana: ["haryana", "હરિયાણા", "हरियाणा"],
  Karnataka: ["karnataka", "કર્ણાટક", "कर्नाटक"],
  "Uttar Pradesh": ["uttar pradesh", "ઉત્તર પ્રદેશ", "उत्तर प्रदेश"],
};

type Named = { tokens: string[]; name: string };

function buildNamed(map: Record<string, string[]>, includeKey: boolean): Named[] {
  const out: Named[] = [];
  for (const [name, aliases] of Object.entries(map)) {
    const all = includeKey ? [name, ...aliases] : aliases;
    for (const a of all) {
      const tokens = normalize(a).split(" ").map(foldToken).filter(Boolean);
      if (tokens.length) out.push({ tokens, name });
    }
  }
  return out.sort((a, b) => b.tokens.join(" ").length - a.tokens.join(" ").length);
}

const DISTRICTS = buildNamed(GUJARAT_DISTRICTS, true);
const STATES = buildNamed(STATE_ALIASES, false);

const isLatin = (s: string) => /^[a-z]+$/.test(s);

function tokenEq(tok: string, alias: string): boolean {
  if (tok === alias) return true;
  if (isLatin(alias)) return tok === alias + "s";
  return alias.length >= 3 && tok.startsWith(alias);
}

function findSeq(ftokens: string[], alias: string[]): number {
  for (let i = 0; i + alias.length <= ftokens.length; i++) {
    let ok = true;
    for (let j = 0; j < alias.length; j++) {
      const t = ftokens[i + j];
      const last = j === alias.length - 1;
      if (!(last ? tokenEq(t, alias[j]) : t === alias[j])) {
        ok = false;
        break;
      }
    }
    if (ok) return i;
  }
  return -1;
}

const fold = (list: string[]) => new Set(list.map(foldToken));

const STOP = fold([
  "છે", "છું", "હું", "અને", "ગામ", "જિલ્લો", "જીલ્લો", "જિલ્લા", "તાલુકો", "તાલુકા", "ખેડૂત", "નુ", "નું", "નો", "ની", "ના",
  "માં", "થી", "મારું", "મારુ", "મારી", "મારા", "નામ", "પાસે", "છે.",
  "है", "हूँ", "हूं", "और", "मैं", "में", "से", "का", "की", "के", "गांव", "गाँव", "गाव", "जिला", "तहसील", "किसान", "मेरा", "मेरी", "नाम",
  "from", "and", "i", "my", "village", "district", "taluka", "in", "at", "is", "am", "growing", "have", "grow", "farmer", "mobile",
  "number", "phone", "name", "is", "the", "of", "|",
]);

const NAME_ANCHORS = fold(["નામ", "नाम", "name"]);
const NAME_SKIP = fold(["છે", "है", "is", "હૈ"]);

function isVillageAnchor(f: string): boolean {
  return (
    (f.startsWith(foldToken("ગામ")) && f.length <= 7) ||
    (f.startsWith(foldToken("गाव")) && f.length <= 6) ||
    f === foldToken("ग्राम") ||
    f === "village" ||
    f === "from"
  );
}

function titleCase(s: string): string {
  return s.replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

function collect(tokens: string[], ftokens: string[], from: number, max: number): string {
  const words: string[] = [];
  for (let i = from; i < tokens.length && words.length < max; i++) {
    const f = ftokens[i];
    if (STOP.has(f) || /^\d/.test(f)) break;
    words.push(tokens[i]);
  }
  return words.join(" ");
}

export function parseFarmerSpeech(text: string, lang: VoiceLang): VoiceParsed {
  const norm = normalize(text);
  const out: VoiceParsed = {
    preferredLanguage: lang === "gu" ? "Gujarati" : lang === "hi" ? "Hindi" : "English",
  };
  if (!norm) return out;

  const tokens = norm.split(" ");
  const f = tokens.map(foldToken);
  const used = new Set<number>();

  const squashed = norm.replace(/(?<=\d)\s+(?=\d)/g, "");
  const mob = squashed.match(/(?<!\d)[6-9]\d{9}(?!\d)/);
  if (mob) {
    out.mobile = mob[0];
    for (let i = 0; i < tokens.length; i++) {
      let acc = "";
      for (let j = i; j < tokens.length && /^\d+$/.test(tokens[j]); j++) {
        acc += tokens[j];
        if (acc === mob[0]) {
          for (let k = i; k <= j; k++) {
            f[k] = "|";
            used.add(k);
          }
          break;
        }
        if (acc.length >= 10) break;
      }
      if (used.has(i)) break;
    }
  }

  for (let i = 0; i < tokens.length; i++) {
    if (used.has(i)) continue;
    let num: string | undefined;
    let unitTok: string | undefined;
    let span = 0;
    if (/^\d+(\.\d+)?$/.test(tokens[i]) && i + 1 < tokens.length) {
      num = tokens[i];
      unitTok = f[i + 1];
      span = 2;
    } else {
      const m = tokens[i].match(/^(\d+(?:\.\d+)?)(\D+)$/);
      if (m) {
        num = m[1];
        unitTok = foldToken(m[2]);
        span = 1;
      }
    }
    const unit = unitTok ? UNIT_LOOKUP.get(unitTok) : undefined;
    if (num && unit) {
      const qty = parseFloat(num);
      if (qty > 0) {
        out.expectedQuantity = qty;
        out.unit = unit;
        for (let k = 0; k < span; k++) {
          f[i + k] = "|";
          used.add(i + k);
        }
        break;
      }
    }
  }

  for (const alias of CROP_ALIASES) {
    const at = findSeq(f, alias.tokens);
    if (at >= 0) {
      out.cropName = alias.name;
      out.cropCategory = alias.category;
      for (let k = 0; k < alias.tokens.length; k++) f[at + k] = "|";
      break;
    }
  }

  for (const d of DISTRICTS) {
    const at = findSeq(f, d.tokens);
    if (at >= 0) {
      out.district = d.name;
      out.state = "Gujarat";
      for (let k = 0; k < d.tokens.length; k++) f[at + k] = "|";
      break;
    }
  }
  for (const s of STATES) {
    const at = findSeq(f, s.tokens);
    if (at >= 0) {
      out.state = s.name;
      for (let k = 0; k < s.tokens.length; k++) f[at + k] = "|";
      break;
    }
  }

  const nameAt = f.findIndex((t) => NAME_ANCHORS.has(t));
  if (nameAt >= 0) {
    let start = nameAt + 1;
    while (start < f.length && NAME_SKIP.has(f[start])) start++;
    const name = collect(tokens, f, start, 3);
    if (name) out.fullName = isLatin(foldToken(name.replace(/\s/g, ""))) ? titleCase(name) : name;
  } else {
    const iAm = f.findIndex((t, i) => (t === "am" && f[i - 1] === "i") || (t === "is" && f[i - 1] === "this"));
    if (iAm >= 0) {
      const name = collect(tokens, f, iAm + 1, 3);
      if (name) out.fullName = titleCase(name);
    }
  }

  const vAt = f.findIndex((t) => isVillageAnchor(t));
  if (vAt >= 0) {
    let village = collect(tokens, f, vAt + 1, 2);
    if (!village && vAt > 0 && !STOP.has(f[vAt - 1]) && f[vAt - 1] !== "|") village = tokens[vAt - 1];
    if (village) out.village = /^[a-z ]+$/.test(village.toLowerCase()) ? titleCase(village) : village;
  }

  return out;
}

export function describeFilled(p: VoiceParsed): string[] {
  const keys: (keyof VoiceParsed)[] = [
    "fullName", "mobile", "village", "district", "state", "cropName", "expectedQuantity",
  ];
  return keys.filter((k) => p[k] !== undefined);
}
