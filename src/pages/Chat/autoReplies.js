import { normalizeText } from '../../utils/format';

// Përgjigjet automatike të shitësit (simulim – në një aplikacion real përgjigjen e shkruan personi tjetër).
// Kontrollojmë nëse ndonjë fjalë e mesazhit fillon me një nga fjalët kyçe dhe zgjedhim përgjigjen përkatëse.
const REPLY_RULES = [
  { keywords: ['cmim', 'ulje', 'ofert', 'zbritje', 'final'], reply: 'Çmimi është paksa i negociueshëm. Sa do të ofronit?' },
  { keywords: ['shoh', 'takim', 'takoj', 'pasdite', 'neser', 'sot', 'ku'], reply: 'Po, sigurisht! Mund të takohemi sot pas orës 17:00 në {location}.' },
  { keywords: ['garanci', 'fatur'], reply: 'Po, ka garanci dhe faturë origjinale. Ua tregoj kur të takohemi.' },
  { keywords: ['disponuesh', 'ende', 'akoma'], reply: 'Po, është ende e disponueshme.' },
  { keywords: ['faleminderit', 'flm', 'rregull', 'ok'], reply: 'Ju faleminderit! Ju pres.' },
];

const DEFAULT_REPLY = 'Faleminderit për mesazhin! Ju kthej përgjigje sa më shpejt.';

export function getAutoReply(message, listing) {
  // "Çmimi final?" -> ["cmimi", "final"] (ndajmë tekstin në fjalë me një shprehje të rregullt)
  const words = normalizeText(message).split(/[^a-z0-9]+/);
  const rule = REPLY_RULES.find((item) =>
    item.keywords.some((keyword) => words.some((word) => word.startsWith(keyword)))
  );
  const location = listing.area ? `${listing.city}, ${listing.area}` : listing.city;
  return rule ? rule.reply.replace('{location}', location) : DEFAULT_REPLY;
}

// Mesazhe të gatshme që shfaqen kur biseda është bosh
export const QUICK_MESSAGES = ['Përshëndetje! A është ende e disponueshme?', 'Cili është çmimi final?', 'Ku mund ta shoh?'];
