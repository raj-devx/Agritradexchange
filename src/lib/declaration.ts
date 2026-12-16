/**
 * Farmer declaration shown and accepted when listing produce. Bump DECLARATION_VERSION whenever the
 * wording changes; the accepted version + time + IP are stored with every listing.
 * NOTE: draft wording — have a lawyer review before relying on it.
 */
export const DECLARATION_VERSION = "2026-12-16";

export type Lang = "English" | "Hindi" | "Gujarati";

export const DECLARATION_TITLE: Record<Lang, string> = {
  English: "Confirm your listing",
  Hindi: "अपनी लिस्टिंग की पुष्टि करें",
  Gujarati: "તમારી લિસ્ટિંગની પુષ્ટિ કરો",
};

export const DECLARATION_INTRO: Record<Lang, string> = {
  English: "Please read and confirm each point. This protects honest farmers and buyers.",
  Hindi: "कृपया हर बिंदु पढ़ें और पुष्टि करें। इससे ईमानदार किसानों और खरीदारों की सुरक्षा होती है।",
  Gujarati: "કૃપા કરીને દરેક મુદ્દો વાંચી પુષ્ટિ કરો. આથી પ્રામાણિક ખેડૂતો અને ખરીદદારોનું રક્ષણ થાય છે.",
};

export const DECLARATION_CLAUSES: Record<Lang, { title: string; text: string }[]> = {
  English: [
    { title: "I am a genuine farmer / owner of this produce", text: "The details I have given (name, mobile, village, crop, quantity) are true, and the produce belongs to me or I am authorised to sell it." },
    { title: "My photos and videos are original", text: "All photos and videos I have shared are of this exact produce, taken by me, and have not been edited, borrowed from the internet or taken from another lot." },
    { title: "The agent will find the same produce", text: "When the AgriTradeXchange agent visits or receives my sample, the quality, quantity and condition will match what I have described and shown." },
    { title: "Mismatch means a price deduction; the decision is final", text: "If the produce does not match my description or media (quality, quantity, moisture, mixing, damage, etc.), AgriTradeXchange may reduce the price or reject the lot. The price decided by AgriTradeXchange after inspection is final and binding for this lot." },
    { title: "Unsafe produce is rejected", text: "Produce that is unsafe or not fit for sale (for example banned or excess pesticide residue, mould, contamination or adulteration) will be rejected, and I may be removed from the platform." },
  ],
  Hindi: [
    { title: "मैं इस उपज का वास्तविक किसान / मालिक हूँ", text: "मैंने जो जानकारी दी है (नाम, मोबाइल, गाँव, फसल, मात्रा) वह सही है, और उपज मेरी है या मुझे इसे बेचने का अधिकार है।" },
    { title: "मेरे फोटो और वीडियो असली हैं", text: "मैंने जो भी फोटो और वीडियो भेजे हैं वे इसी उपज के हैं, मैंने खुद लिए हैं, और उनमें कोई बदलाव नहीं किया गया है, न ही इंटरनेट या किसी दूसरे लॉट से लिए गए हैं।" },
    { title: "एजेंट को वही उपज मिलेगी", text: "जब AgriTradeXchange का एजेंट आएगा या मेरा सैंपल लेगा, तो गुणवत्ता, मात्रा और हालत वही होगी जो मैंने बताई और दिखाई है।" },
    { title: "अंतर मिला तो कीमत में कटौती; निर्णय अंतिम", text: "यदि उपज मेरे विवरण या फोटो/वीडियो से मेल नहीं खाती (गुणवत्ता, मात्रा, नमी, मिलावट, खराबी आदि), तो AgriTradeXchange कीमत घटा सकता है या लॉट अस्वीकार कर सकता है। निरीक्षण के बाद AgriTradeXchange द्वारा तय की गई कीमत इस लॉट के लिए अंतिम और बाध्यकारी होगी।" },
    { title: "असुरक्षित उपज अस्वीकार की जाएगी", text: "जो उपज असुरक्षित या बिक्री योग्य नहीं है (जैसे प्रतिबंधित/अधिक कीटनाशक अवशेष, फफूंदी, गंदगी या मिलावट) उसे अस्वीकार कर दिया जाएगा और मुझे प्लेटफॉर्म से हटाया जा सकता है।" },
  ],
  Gujarati: [
    { title: "હું આ ઉપજનો સાચો ખેડૂત / માલિક છું", text: "મેં આપેલી માહિતી (નામ, મોબાઇલ, ગામ, પાક, જથ્થો) સાચી છે, અને ઉપજ મારી છે અથવા તેને વેચવાનો મને અધિકાર છે." },
    { title: "મારા ફોટા અને વિડિયો અસલી છે", text: "મેં મોકલેલા બધા ફોટા અને વિડિયો આ જ ઉપજના છે, મેં જાતે લીધેલા છે, તેમાં કોઈ ફેરફાર કર્યો નથી, અને ઇન્ટરનેટ કે બીજા લોટમાંથી લીધેલા નથી." },
    { title: "એજન્ટને એ જ ઉપજ મળશે", text: "જ્યારે AgriTradeXchange ના એજન્ટ આવશે કે મારું સેમ્પલ લેશે, ત્યારે ગુણવત્તા, જથ્થો અને હાલત મેં જણાવેલી અને બતાવેલી મુજબ જ હશે." },
    { title: "તફાવત મળે તો ભાવમાં કપાત; નિર્ણય અંતિમ", text: "જો ઉપજ મારા વર્ણન અથવા ફોટા/વિડિયો સાથે મેળ ન ખાય (ગુણવત્તા, જથ્થો, ભેજ, ભેળસેળ, નુકસાન વગેરે), તો AgriTradeXchange ભાવ ઘટાડી શકે છે અથવા લોટ નામંજૂર કરી શકે છે. નિરીક્ષણ પછી AgriTradeXchange દ્વારા નક્કી કરાયેલો ભાવ આ લોટ માટે અંતિમ અને બંધનકર્તા રહેશે." },
    { title: "અસુરક્ષિત ઉપજ નામંજૂર થશે", text: "જે ઉપજ અસુરક્ષિત અથવા વેચાણ માટે અયોગ્ય હોય (જેમ કે પ્રતિબંધિત/વધુ જંતુનાશક અવશેષ, ફૂગ, ગંદકી કે ભેળસેળ) તેને નામંજૂર કરવામાં આવશે અને મને પ્લેટફોર્મ પરથી દૂર કરી શકાય છે." },
  ],
};

export const DECLARATION_UI: Record<Lang, { review: string; summary: string; accept: string; readFull: string; back: string; confirm: string; mustTick: string; sendingNote: string }> = {
  English: { review: "Review your listing", summary: "Your listing", accept: "I have read and agree to all the points above and to the full Farmer Declaration.", readFull: "Read the full Farmer Declaration", back: "Edit details", confirm: "Confirm & submit listing", mustTick: "Tick every point to continue.", sendingNote: "Your Farmer ID is created at this step and stays the same for every listing." },
  Hindi: { review: "अपनी लिस्टिंग देखें", summary: "आपकी लिस्टिंग", accept: "मैंने ऊपर के सभी बिंदु और पूरा किसान घोषणापत्र पढ़ लिया है और सहमत हूँ।", readFull: "पूरा किसान घोषणापत्र पढ़ें", back: "विवरण बदलें", confirm: "पुष्टि करें और लिस्टिंग जमा करें", mustTick: "आगे बढ़ने के लिए हर बिंदु पर टिक करें।", sendingNote: "आपकी किसान ID इसी चरण में बनती है और हर लिस्टिंग के लिए वही रहती है।" },
  Gujarati: { review: "તમારી લિસ્ટિંગ તપાસો", summary: "તમારી લિસ્ટિંગ", accept: "મેં ઉપરના બધા મુદ્દા અને સંપૂર્ણ ખેડૂત ઘોષણાપત્ર વાંચ્યા છે અને સંમત છું.", readFull: "સંપૂર્ણ ખેડૂત ઘોષણાપત્ર વાંચો", back: "વિગતો બદલો", confirm: "પુષ્ટિ કરો અને લિસ્ટિંગ સબમિટ કરો", mustTick: "આગળ વધવા દરેક મુદ્દા પર ટિક કરો.", sendingNote: "તમારું ખેડૂત ID આ તબક્કે બને છે અને દરેક લિસ્ટિંગ માટે સમાન રહે છે." },
};
