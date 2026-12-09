/* UI translations only. Keep calculator identifiers, formulas and units stable. */
const CivilCalcI18n = (() => {
  const te = Object.freeze({
    'Open-source construction estimation toolkit · v0.2.0': 'ఓపెన్ సోర్స్ నిర్మాణ అంచనా సాధనం · v0.2.0',
    'Toggle dark mode': 'డార్క్ మోడ్ మార్చండి',
    'Preliminary estimates only. Verify measurements, assumptions and results before use. Not a structural design tool.': 'ఇవి ప్రాథమిక అంచనాలు మాత్రమే. ఉపయోగించే ముందు కొలతలు, ఊహలు మరియు ఫలితాలను ధృవీకరించండి. ఇది నిర్మాణాల డిజైన్ సాధనం కాదు.',
    'Language': 'భాష', 'Search calculators': 'గణన సాధనాలను వెతకండి', 'Category': 'వర్గం',
    'All': 'అన్నీ', 'Materials': 'నిర్మాణ సామగ్రి', 'Earthwork': 'మట్టి పనులు', 'Cost': 'ఖర్చు', 'Units': 'కొలత ప్రమాణాలు',
    'Calculation history': 'గణనల చరిత్ర', 'Stored in this browser only.': 'ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ చేయబడుతుంది.',
    'Export CSV': 'CSV ఎగుమతి', 'Clear history': 'చరిత్రను తొలగించండి', 'Source code and issue reports': 'సోర్స్ కోడ్ మరియు సమస్యల నివేదికలు',
    'Calculate': 'లెక్కించండి', 'Enter valid positive measurements.': 'చెల్లుబాటు అయ్యే ధనాత్మక కొలతలను నమోదు చేయండి.',
    'Result exceeds numeric range': 'ఫలితం సంఖ్యా పరిధిని మించిపోయింది', 'Occupied volume cannot exceed excavation': 'ఆక్రమిత ఘనపరిమాణం తవ్వకం ఘనపరిమాణాన్ని మించకూడదు',
    'No calculators found.': 'గణన సాధనాలు ఏవీ కనుగొనబడలేదు.',
    'Concrete volume': 'కాంక్రీట్ ఘనపరిమాణం', 'Steel weight': 'ఉక్కు బరువు', 'Brickwork': 'ఇటుక పని', 'Excavation': 'తవ్వకం',
    'Plaster mortar': 'ప్లాస్టరింగ్ మోర్టార్', 'Floor tiles': 'నేల టైల్స్', 'Construction cost': 'నిర్మాణ ఖర్చు', 'Land conversion': 'భూమి విస్తీర్ణ మార్పిడి',
    'Paint quantity': 'పెయింట్ పరిమాణం', 'Cement bags': 'సిమెంట్ సంచులు', 'Aggregate mass': 'కంకర ద్రవ్యరాశి', 'Backfill': 'తిరిగి మట్టి నింపడం',
    'Circular column volume': 'వృత్తాకార స్తంభం ఘనపరిమాణం', 'Formwork area': 'ఫార్మ్‌వర్క్ వైశాల్యం', 'Slope': 'వాలు',
    'Square feet to square metres': 'చదరపు అడుగుల నుండి చదరపు మీటర్లకు', 'Acres to gajalu': 'ఎకరాల నుండి గజాలకు', 'Material cost': 'సామగ్రి ఖర్చు',
    'Length (m)': 'పొడవు (m)', 'Width (m)': 'వెడల్పు (m)', 'Depth (m)': 'లోతు (m)', 'Diameter (mm)': 'వ్యాసం (mm)', 'Total length (m)': 'మొత్తం పొడవు (m)',
    'Net wall volume (m³)': 'గోడ నికర ఘనపరిమాణం (m³)', 'Nominal brick length (mm)': 'ఇటుక నామమాత్రపు పొడవు (mm)',
    'Nominal brick width (mm)': 'ఇటుక నామమాత్రపు వెడల్పు (mm)', 'Nominal brick height (mm)': 'ఇటుక నామమాత్రపు ఎత్తు (mm)',
    'Net area (m²)': 'నికర వైశాల్యం (m²)', 'Thickness (mm)': 'మందం (mm)', 'Area (m²)': 'వైశాల్యం (m²)',
    'Tile length (mm)': 'టైల్ పొడవు (mm)', 'Tile width (mm)': 'టైల్ వెడల్పు (mm)', 'Wastage (%)': 'వృథా (%)',
    'Built-up area (sq ft)': 'నిర్మిత వైశాల్యం (sq ft)', 'Rate (₹/sq ft)': 'ధర (₹/sq ft)', 'Area (gajalu / sq yd)': 'విస్తీర్ణం (గజాలు / sq yd)',
    'Number of coats': 'పూతల సంఖ్య', 'Coverage (m²/L per coat)': 'ఒక్క పూతకు కవరేజ్ (m²/L)', 'Cement mass (kg)': 'సిమెంట్ ద్రవ్యరాశి (kg)', 'Bag mass (kg)': 'సంచి ద్రవ్యరాశి (kg)',
    'Volume (m³)': 'ఘనపరిమాణం (m³)', 'Bulk density (kg/m³)': 'బల్క్ సాంద్రత (kg/m³)', 'Excavation volume (m³)': 'తవ్వకం ఘనపరిమాణం (m³)', 'Occupied volume (m³)': 'ఆక్రమిత ఘనపరిమాణం (m³)',
    'Diameter (m)': 'వ్యాసం (m)', 'Height (m)': 'ఎత్తు (m)', 'Number of columns': 'స్తంభాల సంఖ్య', 'Column width (m)': 'స్తంభం వెడల్పు (m)', 'Column depth (m)': 'స్తంభం లోతు (m)',
    'Rise (m)': 'నిలువు ఎత్తు (m)', 'Horizontal run (m)': 'క్షితిజ సమాంతర దూరం (m)', 'Area (sq ft)': 'వైశాల్యం (sq ft)', 'Acres': 'ఎకరాలు', 'Quantity': 'పరిమాణం', 'Unit rate (₹)': 'ఒక్క యూనిట్ ధర (₹)',
    'L × W × D': 'పొడవు × వెడల్పు × లోతు (L × W × D)', 'D² × L / 162; approximate': 'D² × L / 162; సుమారు విలువ',
    'Nominal dimensions include mortar joints': 'నామమాత్రపు కొలతల్లో మోర్టార్ జాయింట్లు కూడా ఉంటాయి', 'Rectangular excavation: L × W × D': 'దీర్ఘచతురస్రాకార తవ్వకం: L × W × D',
    'Wet volume = area × thickness': 'తడి మిశ్రమ ఘనపరిమాణం = వైశాల్యం × మందం', 'Round up after adding wastage': 'వృథాను కలిపిన తర్వాత తదుపరి పూర్ణసంఖ్యకు పెంచండి',
    'Area × rate; exclusions depend on rate': 'వైశాల్యం × ధర; మినహాయింపులు ధరపై ఆధారపడతాయి', '1 sq yd = 9 sq ft; 4840 sq yd = 1 acre': '1 sq yd = 9 sq ft; 4840 sq yd = 1 ఎకరం',
    'Area × coats / coverage': 'వైశాల్యం × పూతల సంఖ్య / కవరేజ్', 'Round up mass / bag mass': 'ద్రవ్యరాశి / సంచి ద్రవ్యరాశి; తదుపరి పూర్ణసంఖ్యకు పెంచండి',
    'Volume × user supplied bulk density': 'ఘనపరిమాణం × వినియోగదారు ఇచ్చిన బల్క్ సాంద్రత', 'Difference; excludes compaction adjustment': 'వ్యత్యాసం; మట్టి కుదింపు సవరణ కలపలేదు',
    'π × D² / 4 × H × N': 'π × D² / 4 × H × N (వ్యాసం, ఎత్తు, సంఖ్య)', 'Four vertical faces only': 'నాలుగు నిలువు ఉపరితలాలు మాత్రమే',
    'Rise / run × 100': 'నిలువు ఎత్తు / సమాంతర దూరం × 100', '1 sq ft = 0.09290304 m²': '1 చదరపు అడుగు = 0.09290304 m²', '1 acre = 4840 sq yd': '1 ఎకరం = 4840 sq yd', 'Quantity × unit rate': 'పరిమాణం × ఒక్క యూనిట్ ధర'
  });
  const key = 'civilcalc-language';
  const normalizeLanguage = lang => lang === 'te' ? 'te' : 'en';
  const t = (text, lang) => lang === 'te' && Object.hasOwn(te, text) ? te[text] : text;
  const normalize = text => text.normalize('NFC').trim().toLowerCase();
  const matches = (name, query) => [name, t(name, 'te')].some(text => normalize(text).includes(normalize(query)));
  function readLanguage(storage) {
    try { return normalizeLanguage(storage.getItem(key)); } catch { return 'en'; }
  }
  function writeLanguage(storage, lang) {
    try { storage.setItem(key, normalizeLanguage(lang)); } catch { /* Storage is optional. */ }
  }
  return { t, matches, normalizeLanguage, readLanguage, writeLanguage };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = CivilCalcI18n;
