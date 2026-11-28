// Sorte i dimenzije drveća na stanju (izvori: Stock youngtrees 13-11-2026.xlsx, voorraad engels.xlsx 28.11.2026)
// - tabela na stranici proizvoda.
// Ovaj fajl NE SME imati import-e, jer ga prerender skripta ucitava direktno u Node-u.
// Kod dimenzije: '6-8 HO' = obim stabla 6-8 cm (meri se na 1 m od tla), visokostablo; '175/200' = visina u cm;
// GEV = razgranato od osnove (heister); ST225 = visina stabla 225 cm; 3xv = 3x presađivano; 2J = 2 godine;
// KR2 = kruna 2 godine; H250 = visina 250 cm; MS = višestablo; HS = polustablo; SOL = solitar;
// SP / SPL = visoki / niski špalir, R150x125 = ram špalira š×v cm; KL = sa busenom (balom); C = kontejner,
// C30 = kontejner 30 L; WB = golog korena; P9 = saksija 9 cm; HEDGE = gotova živa ograda; BALL = kugla.
// Kolicine i cene se namerno NE prikazuju (menjaju se).

export const STOCK_DATE = '2026-11-28';

export const stockLabels = {
  ro: { title: 'Soiuri și dimensiuni disponibile la comandă', cultivar: 'Soi', sizes: 'Dimensiuni',
    note: 'Ex. „circumferința tulpinii 6–8 cm” (cod pepinieră 6-8 HO) = circumferința trunchiului, măsurată la 1 m de la sol, nu diametrul; înălțimea este în cm. Plantele sunt aprovizionate la comandă de la pepiniere partenere; disponibilitatea, cantitățile și prețurile se confirmă în oferta personalizată.' },
  en: { title: 'Cultivars and sizes available to order', cultivar: 'Cultivar', sizes: 'Sizes',
    note: 'E.g. "trunk girth 6–8 cm" (nursery code 6-8 HO) = trunk circumference measured 1 m above the ground, not the diameter; heights are in cm. Plants are sourced to order from partner nurseries; availability, quantities and prices are confirmed in your personalised quote.' },
  de: { title: 'Lieferbare Sorten und Größen', cultivar: 'Sorte', sizes: 'Größen',
    note: 'Z. B. „Stammumfang 6–8 cm“ (Baumschulcode 6-8 HO, StU) = Umfang des Stammes in 1 m Höhe, nicht der Durchmesser; Höhenangaben in cm. Die Pflanzen werden auf Bestellung von Partnerbaumschulen bezogen; Verfügbarkeit, Mengen und Preise bestätigen wir in Ihrem individuellen Angebot.' }
};

const sizeWords = {
  ro: { girth: 'circumferința tulpinii', height: 'înălțime', HO: 'tulpină înaltă', GEV: 'ramificat de la bază', ST: n => `tulpină ${n} cm`,
    J: n => (n === '1' ? '1 an' : `${n} ani`), xv: n => `transplantat de ${n} ori`, KR: n => `coroană de ${n} ani`, H: n => `înălțime ${n} cm`,
    MS: 'multitulpină', HS: 'semi-tulpină', SOL: 'exemplar solitar', SP: 'spalier înalt', SPL: 'spalier jos', KL: 'cu balot',
    C: 'în container', WB: 'cu rădăcină nudă', HEDGE: 'gard viu gata format', BALL: 'formă de sferă',
    CL: n => `container ${n} L`, P: n => `ghiveci ${n} cm`, R: (a, b) => `cadru ${a}×${b} cm` },
  en: { girth: 'trunk girth', height: 'height', HO: 'standard', GEV: 'feathered', ST: n => `clear stem ${n} cm`,
    J: n => (n === '1' ? '1 yr' : `${n} yrs`), xv: n => `${n}× transplanted`, KR: n => `${n}-yr crown`, H: n => `height ${n} cm`,
    MS: 'multi-stem', HS: 'half-standard', SOL: 'specimen', SP: 'high pleached', SPL: 'low espalier', KL: 'rootballed',
    C: 'container', WB: 'bare root', HEDGE: 'instant hedge', BALL: 'ball shape',
    CL: n => `${n} L container`, P: n => `${n} cm pot`, R: (a, b) => `frame ${a}×${b} cm` },
  de: { girth: 'Stammumfang', height: 'Höhe', HO: 'Hochstamm', GEV: 'Heister', ST: n => `Stammhöhe ${n} cm`,
    J: n => `${n}-jährig`, xv: n => `${n}× verpflanzt`, KR: n => `Krone ${n}-jährig`, H: n => `Höhe ${n} cm`,
    MS: 'mehrstämmig', HS: 'Halbstamm', SOL: 'Solitär', SP: 'Hochspalier', SPL: 'Niedrigspalier', KL: 'mit Ballen',
    C: 'Container', WB: 'wurzelnackt', HEDGE: 'Fertighecke', BALL: 'Kugelform',
    CL: n => `Container ${n} L`, P: n => `Topf ${n} cm`, R: (a, b) => `Gerüst ${a}×${b} cm` }
};

const FLAGS = ['HO', 'GEV', 'MS', 'HS', 'SOL', 'SP', 'SPL', 'KL', 'C', 'WB', 'HEDGE', 'BALL'];

// '8-10 ST225 3xv' -> 'circumferința tulpinii 8–10 cm, tulpină 225 cm, transplantat de 3 ori'
// Kod može i bez mere na početku (npr. 'SPL R90x120 C', 'P9').
export const formatSize = (code, lang) => {
  const w = sizeWords[lang] || sizeWords.ro;
  const tokens = code.split(' ');
  const parts = [];
  if (/^\d+([-/]\d+)?$/.test(tokens[0])) {
    const main = tokens.shift();
    const range = main.replace(/[-/]/, '–');
    parts.push(main.includes('/') ? `${w.height} ${range} cm` : `${w.girth} ${range} cm`);
  }
  for (const tok of tokens) {
    let m;
    if (FLAGS.includes(tok)) parts.push(w[tok]);
    else if ((m = tok.match(/^C(\d+)$/))) parts.push(w.CL(m[1]));
    else if ((m = tok.match(/^P(\d+)$/))) parts.push(w.P(m[1]));
    else if ((m = tok.match(/^R(\d+)x(\d+)$/))) parts.push(w.R(m[1], m[2]));
    else if ((m = tok.match(/^ST(\d+)$/))) parts.push(w.ST(m[1]));
    else if ((m = tok.match(/^KR(\d)$/))) parts.push(w.KR(m[1]));
    else if ((m = tok.match(/^(\d)J$/))) parts.push(w.J(m[1]));
    else if ((m = tok.match(/^(\d)xv$/))) parts.push(w.xv(m[1]));
    else if ((m = tok.match(/^H(\d+)$/))) parts.push(w.H(m[1]));
    else parts.push(tok);
  }
  return parts.join(', ');
};

// id proizvoda -> [[sorta, [kodovi dimenzija]]]
export const productStock ={
  1: [
    ["Thuja occidentalis 'Smaragd'", ["250/275 KL", "275/300 KL"]]
  ],
  2: [
    ["Taxus baccata", ["40/60 KL", "60/80 KL", "80/100 KL", "100/125 KL", "125/150 KL", "175/200 KL", "200/225 KL", "225/250 KL"]]
  ],
  3: [
    ["Pinus nigra", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "150/175 SOL KL", "175/200 SOL KL", "200/250 SOL C", "200/250 SOL KL", "250/300 SOL KL", "300/350 SOL KL", "350/400 SOL KL"]]
  ],
  7: [
    ["Catalpa bignonioides", ["12-14 HO", "14-16 HO", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 3xv KL"]],
    ["Catalpa bignonioides 'Nana'", ["12-14 HO C", "14-16", "14-16 HO C", "16-18 ST220 3xv", "16-18 HO C", "18-20 ST225 3xv", "20-25 ST225 3xv"]]
  ],
  8: [
    ["Magnolia grandiflora 'Galissonnière'", ["14-16 HO C", "16-18 HO C", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "300/350 SOL C", "350/400 SOL C"]],
    ["Magnolia grandiflora", ["6-8 GEV C", "6-8 HO C", "8-10 GEV C", "8-10 HO C", "10-12 HO C", "12-14 HO C", "14-16 HO C", "16-18 HO C", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]]
  ],
  9: [
    ["Prunus laurocerasus 'Angustifolia'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "120/140 KL", "175/200 KL", "500/600 C"]],
    ["Prunus laurocerasus 'Caucasica'", ["8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "100/125 KL", "125/150 KL", "150/175 KL", "175/200 KL"]],
    ["Prunus laurocerasus 'Elly'", ["14-16 HO C"]],
    ["Prunus laurocerasus 'Novita'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "60/80 KL", "80/100 KL", "100/125 KL", "120/140 KL", "140/160 KL", "175/200 KL"]],
    ["Prunus laurocerasus 'Etna'", ["60/80 KL", "80/100 KL", "150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]],
    ["Prunus laurocerasus 'Rotundifolia'", ["60/80 KL", "80/100 KL", "125/150 KL", "150/175 KL", "250/300 KL"]]
  ],
  10: [
    ["Photinia × fraseri 'Red Robin'", ["6-8 SP ST180 R100x100 C", "8-10 SP ST180 R100x100 C", "10-12 HO C", "10-12 SP C"]],
    ["Photinia × fraseri 'Pink Marble'", ["175/200 MS C"]]
  ],
  17: [
    ["Hibiscus syriacus", ["200/250 MS C", "250/300 MS C"]]
  ],
  22: [
    ["Astilbe × arendsii 'Astary White'", ["P9"]]
  ],
  37: [
    ["Olea europaea", ["12-14 HS C", "14-16 HS C", "16-18 HS C", "18-20 HS C", "25-30 HO C", "30-35 HO C"]]
  ],
  39: [
    ["× Cupressocyparis leylandii", ["225/250 KL", "275/300 KL", "300/350 KL", "700/800 KL"]]
  ],
  43: [
    ["Lagerstroemia indica", ["200/250 MS C", "250/300 MS C", "300/350 C"]]
  ],
  45: [
    ["Prunus serrula", ["6-8 HO", "8-10 HO", "16-18 HO C", "200/250 MS KL", "250/300 MS KL"]],
    ["Prunus × yedoensis", ["6-8 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "175/200"]],
    ["Prunus 'Accolade'", ["8-10 HO C", "10-12 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "175/200 MS KL", "200/250 GEV", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Prunus 'Spire'", ["16-18 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250 GEV"]],
    ["Prunus 'Umineko'", ["6-8 HO", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "175/200 GEV", "200/250 GEV", "200/250 GEV 2J"]],
    ["Prunus sargentii 'Rancho'", ["20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200", "200/250"]],
    ["Prunus serrulata 'Amanogawa'", ["6-8 HO", "8-10 GEV C", "10-12 GEV C", "12-14 GEV 3xv KL", "12-14 GEV C", "175/200", "200/250 GEV"]],
    ["Prunus serrulata 'Fugenzo'", ["6-8 HO", "8-10 HO", "10-12 HO", "175/200 GEV", "200/250 GEV"]],
    ["Prunus serrulata 'Kanzan'", ["6-8 HO", "6-8 ST225", "8-10 HO", "12-14 ST225", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Prunus serrulata 'Shirotae'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Prunus serrulata 'Shōgetsu'", ["6-8 HO"]],
    ["Prunus serrulata 'Sunset Boulevard'", ["175/200 GEV"]],
    ["Prunus serrulata 'Taihaku'", ["6-8 HO", "8-10 HO", "10-12 HO"]],
    ["Prunus subhirtella 'Autumnalis Rosea'", ["8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Prunus serrulata 'Kiku-shidare-zakura'", ["6-8 KL", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Prunus 'Pandora'", ["16-18 HO C", "18-20 HO C"]],
    ["Prunus × schmittii", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Prunus subhirtella 'Autumnalis'", ["12-14 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL"]]
  ],
  46: [
    ["Acer palmatum 'Atropurpureum'", ["8-10 HO C"]],
    ["Acer palmatum var. dissectum 'Garnet'", ["HO ST80 C"]],
    ["Acer palmatum 'Tsukasa Silhouette'", ["400/450 SOL C"]]
  ],
  49: [
    ["Prunus serrulata 'Royal Burgundy'", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO 3xv KL"]]
  ],
  50: [
    ["Albizia julibrissin", ["6-8 HO", "6-8 HO C", "8-10 HO", "8-10 HO C", "10-12 HO", "12-14 HO", "12-14 HO C", "14-16 HO C", "16-18 HO C", "100/125 MS C", "150/175 MS C", "175/200 MS C", "200/250", "200/250 MS C"]],
    ["Albizia julibrissin 'Ombrella'", ["6-8 HO", "8-10 HO", "10-12 HO", "200/250"]]
  ],
  51: [
    ["Albizia julibrissin 'Rosea'", ["175/200 MS KL", "200/250 MS KL", "300/350 MS KL"]]
  ],
  52: [
    ["Tilia platyphyllos", ["6-8 HO", "6-8 KL", "8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Tilia platyphyllos 'Rubra'", ["10-12 HO", "175/200"]],
    ["Tilia platyphyllos 'Örebro'", ["6-8 HO", "10-12 HO", "200/250"]],
    ["Tilia platyphyllos 'Delft'", ["16-18 HO 3xv KL"]]
  ],
  53: [
    ["Tilia cordata", ["6-8 KL", "8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 3xv", "12-14 HO C", "12-14 HO 3xv KL", "14-16 3xv", "14-16 HO C", "14-16 HO 3xv KL", "14-16 SP ST180 R150x150 C", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL"]],
    ["Tilia cordata 'Greenspire'", ["6-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "12-14 SP ST180 R150x125 C", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250"]],
    ["Tilia cordata 'Rancho'", ["8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250 GEV"]],
    ["Tilia cordata 'Winter Orange'", ["6-8 HO", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "175/200", "200/250 2J"]],
    ["Tilia cordata 'Böhlje'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Tilia cordata 'Roelvo'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  54: [
    ["Tilia tomentosa", ["6-8 KL", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO C"]],
    ["Tilia tomentosa 'Brabant'", ["6-8 HO", "8-10 HO", "10-12 HO", "175/200"]],
    ["Tilia tomentosa 'Doornik'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  55: [
    ["Pinus sylvestris", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200 SOL C", "300/350 SOL C", "300/350 SOL KL", "350/400 SOL KL", "400/450 SOL KL"]]
  ],
  56: [
    ["Quercus rubra", ["6-8 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  57: [
    ["Liquidambar styraciflua", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO GEV", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200", "200/250", "200/250 2J"]],
    ["Liquidambar styraciflua 'Lane Roberts'", ["8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL"]],
    ["Liquidambar styraciflua 'Worplesdon'", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO GEV", "12-14 HO 3xv KL", "14-16 HO GEV", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "20-25 HO C", "25-30 HO 3xv KL", "175/200", "200/250"]],
    ["Liquidambar styraciflua 'Kuijck Garden'", ["10-12 HO C", "12-14 HO C", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL"]],
    ["Liquidambar styraciflua 'Kuijck Street'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Liquidambar styraciflua 'Palo Alto'", ["16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL"]],
    ["Liquidambar styraciflua 'Slender Silhouette'", ["8-10 GEV KL", "10-12 GEV KL", "12-14 GEV 3xv KL", "14-16 GEV 3xv KL", "14-16 GEV C", "16-18 GEV 3xv KL", "16-18 GEV C", "18-20 GEV 3xv KL", "20-25 GEV C"]],
    ["Liquidambar styraciflua 'Gum Ball'", ["8-10 HO C", "10-12 HO C", "14-16 HO 3xv KL"]],
    ["Liquidambar orientalis", ["175/200 MS KL", "200/250 MS KL"]]
  ],
  58: [
    ["Liriodendron tulipifera", ["6-8 HO", "8-10 HO", "8-10 HO GEV", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "18-20 3xv", "175/200", "200/250 GEV"]],
    ["Liriodendron tulipifera 'Aureomarginatum'", ["6-8 HO", "8-10 HO", "10-12 HO"]],
    ["Liriodendron chinense", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  59: [
    ["Acer platanoides 'Crimson Sentry'", ["175/200 WB"]]
  ],
  60: [
    ["Magnolia × soulangeana 'Heaven Scent'", ["6-8 GEV", "8-10 HO GEV", "10-12 HO GEV", "12-14 HO GEV"]],
    ["Magnolia 'Big Dude'", ["14-16 HO C"]],
    ["Magnolia 'Galaxy'", ["8-10 HO C", "10-12 HO C", "12-14 HO C", "150/175 MS KL", "175/200 MS KL"]],
    ["Magnolia × soulangeana", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "150/175 MS C", "150/175 MS KL", "175/200 MS C", "175/200 MS KL", "200/250 MS C", "200/250 MS KL", "250/300 MS KL", "400/450 MS KL"]]
  ],
  61: [
    ["Prunus cerasifera 'Nigra'", ["6-8 GEV", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "14-16 HO KL", "175/200 GEV", "175/200 MS KL", "200/250 GEV", "200/250 MS KL", "250/300 MS KL"]]
  ],
  63: [
    ["Acer rubrum", ["8-10 HO", "18-20 HO 3xv KL"]],
    ["Acer rubrum 'Autumn Flame'", ["6-8 HO", "8-10 HO", "200/250"]],
    ["Acer rubrum 'Brandywine'", ["6-8 HO", "7-8 HO"]],
    ["Acer rubrum 'October Glory'", ["6-8 HO", "7-8", "200/250"]],
    ["Acer rubrum 'Red Pointe'", ["8-10 HO", "10-12 HO", "200/250"]],
    ["Acer rubrum 'Red Sunset'", ["6-8 HO", "7-8 HO", "8-10 HO", "200/250", "200/250 MS KL", "250/300 MS KL"]],
    ["Acer rubrum 'Scanlon'", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "200/250"]],
    ["Acer rubrum 'Summer Red'", ["6-8 HO", "8-10 HO", "10-12 HO"]],
    ["Acer rubrum 'Sun Valley'", ["6-8 HO", "7-8 HO", "8-10 HO"]],
    ["Acer rubrum 'Fairview Flame'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]]
  ],
  64: [
    ["Platanus × hispanica (× acerifolia)", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250 2J"]],
    ["Platanus × hispanica 'Alphen's Globe'", ["8-10 ST220", "8-10 ST225", "10-12 ST225", "10-12 HO C", "12-14 ST220", "12-14 ST225", "12-14 HO C"]]
  ],
  65: [
    ["Robinia pseudoacacia 'Umbraculifera'", ["6-8 ST225", "8-10 ST225", "8-10 HO KL", "10-12 ST225", "10-12 HO C", "10-12 HO 3xv KL", "12-14 ST225", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]]
  ],
  66: [
    ["Betula pendula", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250"]],
    ["Betula 'Royal Frost'", ["6-8 GEV", "8-10 HO GEV", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "16-18 HO 3xv KL", "200/250 GEV"]],
    ["Betula pendula 'Fastigiata'", ["7-8 HO", "8-10 HO GEV", "18-20 HO 3xv KL"]],
    ["Betula pendula 'Laciniata'", ["10-12 HO"]],
    ["Betula pendula 'Purpurea'", ["6-8 HO", "8-10 HO"]],
    ["Betula pendula 'Youngii'", ["6-8 GEV", "8-10 HO GEV", "16-18 HO C"]],
    ["Betula pendula 'Zwitsers Glorie'", ["10-12 HO", "175/200"]],
    ["Betula pendula 'Tristis'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  74: [
    ["Fraxinus ornus 'Louisa Lady'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "200/250"]],
    ["Fraxinus ornus 'Paus Johannes-Paulus II'", ["175/200"]],
    ["Fraxinus ornus 'Obelisk'", ["14-16 HO 3xv KL"]],
    ["Fraxinus ornus", ["8-10 HO C", "10-12 HO C"]]
  ],
  75: [
    ["Carpinus betulus 'A. Beeckman'", ["6-8 HO", "8-10 HO", "10-12 HO", "200/250"]],
    ["Carpinus betulus 'Fastigiata'", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "10-12 HO", "10-12 HO GEV", "10-12 GEV KL", "10-12 HO C", "10-12 GEV C", "12-14 HO", "12-14 GEV 3xv KL", "12-14 GEV C", "12-14 HO C", "14-16 GEV 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "14-16 GEV C", "16-18 GEV 3xv KL", "16-18 HO 3xv KL", "18-20 GEV 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250"]],
    ["Carpinus betulus 'Frans Fontaine'", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "10-12 GEV KL", "12-14 GEV 3xv KL", "14-16 GEV 3xv KL", "200/250"]],
    ["Carpinus betulus 'Lucas'", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "10-12 HO", "10-12 HO GEV", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO GEV", "12-14 HO C", "12-14 HO 3xv KL", "12-14 GEV KL", "14-16 HO", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "200/250"]]
  ],
  76: [
    ["Acer saccharinum", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "175/200"]],
    ["Acer saccharinum 'Born's Gracious'", ["10-12 HO"]],
    ["Acer saccharinum 'Elegant'", ["6-8 HO", "8-10 HO", "10-12 HO"]],
    ["Acer saccharinum 'Laciniatum Wieri'", ["8-10 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Acer saccharinum 'Pyramidale'", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]]
  ],
  78: [
    ["Cercis siliquastrum", ["8-10 HO", "80/100 C", "100/125 C", "125/150 C", "125/150 MS C", "150/175 MS C", "175/200 GEV", "175/200 MS C", "200/250 GEV", "200/250 MS C"]]
  ],
  79: [
    ["Acer platanoides", ["6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "18-20 HO C", "175/200", "200/250"]],
    ["Acer platanoides 'Cleveland'", ["6-8 GEV", "6-8 HO", "7-8 HO", "12-14 HO C", "14-16 HO C", "18-20 HO C", "200/250", "200/250 HO"]],
    ["Acer platanoides 'Columnare'", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "175/200", "200/250", "200/250 GEV", "200/250 GEV 2J"]],
    ["Acer platanoides 'Deborah'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO C"]],
    ["Acer platanoides 'Drummondii'", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO C", "12-14 HO C", "175/200", "200/250"]],
    ["Acer platanoides 'Emerald Queen'", ["6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO GEV", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO C", "14-16 HO C", "175/200"]],
    ["Acer platanoides 'Fairview'", ["6-8 HO", "8-10 HO", "8-10 HO GEV", "10-12 HO", "14-16 HO C", "16-18 HO C", "18-20 HO C", "175/200"]],
    ["Acer platanoides 'Farlake's Green'", ["6-8 GEV", "6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "175/200", "200/250 GEV"]],
    ["Acer platanoides 'Globosum'", ["6-8 ST180", "6-8 ST200", "6-8 ST225", "6-8 ST250", "7-8 HO", "8-10 ST200", "8-10 ST220", "8-10 ST225", "8-10 ST250", "10-12 ST225", "10-12 ST250", "10-12 HO C", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]],
    ["Acer platanoides 'Peterse Grüne'", ["8-10 HO"]],
    ["Acer platanoides 'Princeton Gold'", ["6-8 HO", "8-10 HO", "200/250"]],
    ["Acer platanoides 'Royal Red'", ["6-8 HO", "6-8 HO C", "8-10 HO", "8-10 HO C", "150/175", "175/200", "200/250"]]
  ],
  80: [
    ["Malus 'Braendkjaer'", ["6-8 HO", "8-10 HO", "10-12 HO"]],
    ["Malus 'Butterball'", ["8-10 HO"]],
    ["Malus 'Evereste'", ["6-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "175/200", "200/250", "200/250 MS KL", "250/300 MS KL"]],
    ["Malus 'John Downie'", ["8-10 HO", "175/200", "200/250"]],
    ["Malus 'Mokum'", ["6-8 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "175/200", "200/250 GEV 2J"]],
    ["Malus 'Red Sentinel'", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO 3xv KL", "175/200"]],
    ["Malus 'Scarlet'", ["6-8 HO", "200/250"]],
    ["Malus 'Veitch's Scarlet'", ["6-8 HO", "8-10 HO"]],
    ["Malus baccata 'Street Parade'", ["6-8 KL", "8-10 HO KL", "10-12 HO 3xv KL"]],
    ["Malus 'Comtesse de Paris'", ["12-14 HO C"]],
    ["Malus 'Golden Hornet'", ["10-12 HO C", "12-14 HO C", "150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "350/400 MS KL"]],
    ["Malus 'Red Obelisk'", ["8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO 3xv KL"]],
    ["Malus 'Royalty'", ["6-8 KL", "8-10 HO KL", "10-12 HO 3xv KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]],
    ["Malus 'Rudolph'", ["10-12 HO C", "10-12 HO 3xv KL", "12-14 HO 3xv KL"]],
    ["Malus sylvestris", ["14-16 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Malus toringo 'Brouwers Beauty'", ["8-10 HO C", "10-12 HO C", "12-14 HO C"]]
  ],
  88: [
    ["Ilex aquifolium", ["12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250 C"]],
    ["Ilex 'Nellie R. Stevens'", ["8-10 HO KL", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Ilex × meserveae 'Blue Prince'", ["60/80 KL", "80/100 KL"]],
    ["Ilex × meserveae 'Heckenfee'", ["150/175 SOL C"]],
    ["Ilex × meserveae 'Heckenstar'", ["150/175 SOL C"]]
  ],
  89: [
    ["Pinus wallichiana", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "150/175 SOL KL", "175/200 SOL C", "175/200 SOL KL", "175/200 MS C", "200/250 SOL C", "200/250 SOL KL", "200/250 MS C", "250/300 SOL C", "250/300 SOL KL", "250/300 MS C", "300/350 SOL KL", "350/400 SOL KL"]]
  ],
  92: [
    ["Populus nigra", ["16-18 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Populus nigra 'Italica'", ["10-12 GEV KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 GEV 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 GEV 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Populus nigra 'Vereecken'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Populus simonii 'Fastigiata'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  95: [
    ["Acer buergerianum", ["6-8 HO", "7-8", "8-10 HO"]]
  ],
  96: [
    ["Acer campestre", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250", "200/250 MS C", "250/300 MS C", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Acer campestre 'Elegant'", ["7-8", "200/250"]],
    ["Acer campestre 'Elsrijk'", ["6-8 HO", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "175/200 GEV", "200/250"]],
    ["Acer campestre 'Green Column'", ["6-8 HO", "10-12 HO GEV", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]],
    ["Acer campestre 'Huibers Elegant'", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250 GEV"]],
    ["Acer campestre 'Lienco'", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250"]],
    ["Acer campestre 'Marjolein'", ["200/250 GEV"]],
    ["Acer campestre 'Pasqualli'", ["200/250 GEV"]],
    ["Acer campestre 'Red Shine'", ["6-8 HO", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "150/175 C"]],
    ["Acer campestre 'Fastigiatum'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  97: [
    ["Acer × freemanii 'Armstrong'", ["6-8 HO", "7-8", "7-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "175/200", "200/250"]],
    ["Acer × freemanii 'Autumn Blaze'", ["6-8 HO", "7-8", "8-10 HO", "10-12 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "175/200", "200/250"]],
    ["Acer × freemanii 'Celebration' ('Celzam')", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO"]]
  ],
  98: [
    ["Acer negundo 'Flamingo'", ["8-10 HO", "10-12 HO", "200/250"]],
    ["Acer negundo", ["200/250 C"]]
  ],
  99: [
    ["Acer truncatum × platanoides 'Norwegian Sunset' ('Keithsform')", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "200/250"]],
    ["Acer truncatum × platanoides 'Pacific Sunset' ('Warrenred')", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO"]]
  ],
  100: [
    ["Acer pseudoplatanus", ["6-8 HO", "7-8 HO", "10-12 HO C", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250"]],
    ["Acer pseudoplatanus 'Atropurpureum'", ["6-8 GEV", "8-10 HO", "125/150 C", "175/200", "200/250"]],
    ["Acer pseudoplatanus 'Bruchem'", ["6-8 GEV", "8-10 HO", "8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "175/200", "200/250"]]
  ],
  101: [
    ["Acer tataricum subsp. ginnala", ["175/200", "200/250"]]
  ],
  102: [
    ["Acer × zoeschense 'Annae'", ["6-8 HO", "100/125 C"]]
  ],
  103: [
    ["Alnus cordata", ["6-8 GEV", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO C", "18-20 HO C", "20-25 HO 3xv KL", "20-25 HO C", "25-30 HO 3xv KL"]]
  ],
  104: [
    ["Alnus glutinosa", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "12-14 GEV 3xv KL", "12-14 HO 3xv KL", "14-16 HO", "14-16 GEV 3xv KL", "14-16 HO 3xv KL", "16-18 GEV 3xv KL", "18-20 HO C", "20-25 GEV 3xv KL", "25-30 HO 3xv KL", "30-35 HO 4xv KL", "35-40 HO KL"]],
    ["Alnus glutinosa 'Imperialis'", ["6-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO", "12-14 HO C", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Alnus glutinosa 'Laciniata'", ["12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "25-30 HO 3xv KL"]]
  ],
  105: [
    ["Alnus × spaethii", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "10-12 HO C", "12-14 HO", "12-14 HO C", "14-16 HO", "14-16 HO 3xv KL", "14-16 HO C", "16-18 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 4xv KL", "200/250", "350/400 MS KL"]]
  ],
  106: [
    ["Amelanchier lamarckii", ["6-8 KL", "8-10 HO", "8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "150/175 C30", "175/200 MS C", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]],
    ["Amelanchier arborea 'Robin Hill'", ["6-8 HO", "6-8 KL", "8-10 HO KL", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Amelanchier laevis 'Snowflakes'", ["6-8 HO", "10-12 HO C", "12-14 HO C", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Amelanchier 'Ballerina'", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]],
    ["Amelanchier canadensis 'Rainbow Pillar'", ["200/250 MS KL"]]
  ],
  107: [
    ["Betula albosinensis 'Fascination'", ["6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200"]]
  ],
  108: [
    ["Betula nigra", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "12-14 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200", "200/250"]]
  ],
  109: [
    ["Betula pubescens", ["6-8 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  110: [
    ["Betula utilis 'Doorenbos'", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "175/200 GEV", "200/250", "250/300 MS KL", "300/350 MS KL", "350/400 MS C", "350/400 MS KL", "400/450 MS KL"]]
  ],
  111: [
    ["Carpinus betulus", ["6-8 GEV", "6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "12-14 3xv", "12-14 HO", "12-14 GEV 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 3xv", "14-16 HO", "14-16 HO 3xv KL", "14-16 SP C", "14-16 SP ST180 R150x150 C", "16-18 3xv", "16-18 HO 3xv KL", "16-18 SP C", "18-20 3xv", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 4xv KL", "200/250", "350/400 MS KL", "400/450 MS C", "400/450 MS KL"]],
    ["Carpinus betulus 'Nord'", ["12-14 SOL KL", "14-16 SOL KL", "16-18 SOL KL", "18-20 SOL KL", "20-25 SOL KL"]],
    ["Carpinus betulus 'Rockhampton Red'", ["18-20 HO 3xv KL", "20-25 HO 3xv KL"]]
  ],
  112: [
    ["Carpinus japonica", ["8-10 GEV KL", "10-12 GEV KL", "12-14 GEV 3xv KL", "14-16 GEV 3xv KL", "16-18 GEV 3xv KL", "20-25 GEV 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200"]],
    ["Carpinus japonica 'Chinese Lantern'", ["150/175 MS C", "200/250 MS C"]]
  ],
  113: [
    ["Castanea sativa", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "14-16 3xv", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  114: [
    ["Celtis australis", ["10-12 HO C", "175/200"]],
    ["Celtis occidentalis", ["175/200", "200/250"]]
  ],
  115: [
    ["Cercidiphyllum japonicum", ["200/250 GEV", "200/250 MS KL", "250/300 MS KL"]]
  ],
  116: [
    ["Cercis canadensis", ["6-8 HO", "6-8 HO C", "8-10 HO", "8-10 HO C", "175/200", "200/250"]],
    ["Cercis canadensis 'Merlot'", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "300/350 MS KL"]]
  ],
  117: [
    ["Corylus colurna", ["6-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "20-25 HO C", "175/200"]]
  ],
  118: [
    ["Crataegus monogyna", ["6-8 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "80/100 C"]],
    ["Crataegus laevigata 'Paul's Scarlet'", ["8-10 HO", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Crataegus persimilis 'Splendens'", ["6-8 HO", "8-10 HO", "200/250"]],
    ["Crataegus × lavalleei 'Carrierei'", ["6-8 HO", "12-14 HO 3xv KL"]]
  ],
  119: [
    ["Davidia involucrata", ["6-8 HO"]]
  ],
  120: [
    ["Fagus sylvatica", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "8-10 GEV KL", "8-10 HO KL", "10-12 HO GEV", "10-12 GEV KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 GEV 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 GEV 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 GEV 3xv KL", "16-18 HO 3xv KL", "18-20 GEV 3xv KL", "18-20 HO 3xv KL", "20-25 GEV 3xv KL", "20-25 HO 3xv KL", "20-25 HO C", "25-30 HO 3xv KL", "25-30 HO C", "350/400 MS KL"]],
    ["Fagus sylvatica 'Atropunicea'", ["6-8 GEV", "7-8 HO", "8-10 HO GEV", "8-10 GEV KL", "8-10 HO KL", "8-10 HO C", "10-12 GEV KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 GEV 3xv KL", "14-16 HO 3xv KL", "16-18 GEV 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Fagus sylvatica 'Dawyck Purple'", ["6-8 GEV", "8-10 HO GEV"]],
    ["Fagus sylvatica 'Dawyck'", ["8-10 HO GEV"]],
    ["Fagus sylvatica 'Purpurea Pendula'", ["6-8 GEV", "8-10 HO GEV"]],
    ["Fagus orientalis 'Iskander'", ["12-14 HO 3xv KL"]]
  ],
  121: [
    ["Fraxinus americana 'Autumn Applause'", ["6-8 HO", "8-10 HO"]],
    ["Fraxinus americana 'Autumn Purple'", ["6-8 HO", "8-10 HO", "200/250"]],
    ["Fraxinus americana 'Skyline'", ["8-10 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "200/250"]]
  ],
  122: [
    ["Fraxinus angustifolia 'Raywood'", ["7-8 HO", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "175/200", "200/250"]],
    ["Fraxinus angustifolia", ["14-16 HO C"]]
  ],
  123: [
    ["Fraxinus excelsior", ["10-12 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Fraxinus excelsior 'Altena'", ["6-8 HO", "8-10 HO", "8-10 HO C", "10-12 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]],
    ["Fraxinus excelsior 'Atlas'", ["6-8 HO", "175/200", "200/250"]],
    ["Fraxinus excelsior 'Jaspidea'", ["175/200", "200/250"]]
  ],
  124: [
    ["Fraxinus pennsylvanica 'Summit'", ["6-8 HO", "8-10 HO KL", "10-12 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "175/200", "200/250"]]
  ],
  125: [
    ["Ginkgo biloba", ["6-8 HO", "8-10 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Ginkgo biloba 'Fastigiata Blagon'", ["12-14 GEV C", "14-16 GEV C", "16-18 GEV C"]],
    ["Ginkgo biloba 'Horizontalis'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL"]],
    ["Ginkgo biloba 'Troll'", ["60/80 C"]]
  ],
  126: [
    ["Gleditsia triacanthos f. inermis", ["175/200", "200/250", "350/400 MS KL"]],
    ["Gleditsia triacanthos 'Rubylace'", ["6-8 HO", "8-10 HO"]],
    ["Gleditsia triacanthos 'Speczam'", ["10-12 HO"]],
    ["Gleditsia triacanthos 'Emerald Cascade'", ["10-12 HO C", "12-14 HO C"]],
    ["Gleditsia triacanthos 'Skyline'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Gleditsia triacanthos 'Sunburst'", ["8-10 HO KL"]]
  ],
  127: [
    ["Juglans nigra", ["8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250"]]
  ],
  128: [
    ["Juglans regia", ["6-8 HO", "8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL", "175/200 MS KL", "200/250", "200/250 MS KL", "250/300 MS KL"]]
  ],
  129: [
    ["Koelreuteria paniculata", ["8-10 HO", "175/200 MS KL", "200/250 MS KL"]]
  ],
  130: [
    ["Larix kaempferi", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "175/200", "200/250"]]
  ],
  131: [
    ["Magnolia kobus", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Magnolia × loebneri 'Merrill'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL"]]
  ],
  132: [
    ["Magnolia 'Susan'", ["6-8 GEV", "8-10 HO GEV", "10-12 HO GEV", "12-14 HO GEV", "150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  133: [
    ["Malus domestica 'Elstar'", ["6-8 HO", "8-10 HO", "16-18 HO 3xv KL"]],
    ["Malus domestica 'Glorie van Holland'", ["6-8 HO", "7-8 HO"]],
    ["Malus domestica 'Gravensteiner'", ["6-8 HO", "8-10 HO"]]
  ],
  134: [
    ["Metasequoia glyptostroboides", ["6-8 GEV", "8-10 HO", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "30-35 HO 3xv KL", "35-40 HO 3xv KL", "175/200", "200/250"]]
  ],
  135: [
    ["Morus alba", ["10-12 HO C", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO C", "14-16 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200", "200/250"]],
    ["Morus alba 'Fruitless'", ["8-10 ST220", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Morus alba 'Fastigiata'", ["25-30 HO 3xv KL", "30-35 HO 3xv KL", "35-40 HO 3xv KL"]]
  ],
  136: [
    ["Ostrya carpinifolia", ["6-8 HO", "6-8 HO C", "8-10 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "175/200", "200/250"]]
  ],
  137: [
    ["Parrotia persica", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "8-10 HO KL", "10-12 HO", "10-12 HO GEV", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "200/250"]],
    ["Parrotia persica 'Vanessa'", ["6-8 GEV", "8-10 HO", "10-12 HO C", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]],
    ["Parrotia persica 'Bella'", ["12-14 HO 3xv KL"]],
    ["Parrotia persica 'Fastigiata'", ["14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Parrotia persica 'Persian Spire'", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  138: [
    ["Phellodendron amurense", ["8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "175/200", "175/200 MS C", "200/250", "200/250 MS C", "250/300 MS C"]]
  ],
  139: [
    ["Populus × canadensis 'Robusta'", ["8-10 HO", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "25-30 HO 4xv KL", "30-35 HO 4xv KL", "35-40 HO KL"]],
    ["Populus × canadensis 'Marilandica'", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Populus deltoides 'Purple Tower'", ["20-25 HO 3xv KL"]]
  ],
  140: [
    ["Populus tremula", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "18-20 HO 3xv KL", "200/250"]],
    ["Populus tremula 'Erecta'", ["16-18 GEV 3xv KL", "18-20 GEV 3xv KL", "175/200", "200/250"]]
  ],
  141: [
    ["Prunus avium 'Hedelfinger Riesenkirsche'", ["8-10 HO"]],
    ["Prunus avium 'Kordia'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Prunus avium 'Lapins'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "14-16 HO"]],
    ["Prunus avium 'Plena'", ["8-10 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "200/250", "200/250 GEV"]],
    ["Prunus avium 'Regina'", ["8-10 HO", "10-12 HO", "12-14 HO", "14-16 HO"]],
    ["Prunus avium 'Stella'", ["8-10 HO", "10-12 HO"]],
    ["Prunus avium 'Van'", ["8-10 HO", "10-12 HO"]],
    ["Prunus avium", ["6-8 KL", "8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  142: [
    ["Prunus domestica 'Opal'", ["6-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Prunus domestica 'Victoria'", ["6-8 HO", "8-10 HO"]]
  ],
  143: [
    ["Prunus padus", ["6-8 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250"]],
    ["Prunus padus 'Tiefurt'", ["6-8 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 3xv", "12-14 HO", "12-14 HO 3xv KL", "14-16 3xv", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Prunus padus 'Watereri'", ["8-10 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 3xv", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "175/200"]]
  ],
  144: [
    ["Prunus virginiana 'Canada Red'", ["8-10 HO"]]
  ],
  145: [
    ["Pterocarya fraxinifolia", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "14-16 HO", "175/200", "200/250"]]
  ],
  146: [
    ["Pyrus communis", ["6-8 HO", "8-10 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Pyrus communis 'Conference'", ["6-8 HO", "7-8 HO", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL"]],
    ["Pyrus communis 'Saint Rémy'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "200/250"]],
    ["Pyrus communis 'Zoete Brederode'", ["6-8 HO", "8-10 HO", "10-12 HO"]]
  ],
  147: [
    ["Pyrus calleryana 'Chanticleer'", ["6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 2xv", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "175/200"]]
  ],
  148: [
    ["Pyrus salicifolia 'Pendula'", ["6-8 GEV", "6-8 ST180", "6-8 ST200", "6-8 ST225", "6-8 KL", "8-10 ST200", "8-10 ST225", "8-10 ST225 KR2", "8-10 HO KL", "10-12 ST225 KR2", "10-12 HO 3xv KL", "12-14 ST225", "12-14 HO C", "12-14 HO 3xv KL", "200/250 GEV 2J"]],
    ["Pyrus salicifolia", ["6-8 HO C", "8-10 HO C", "10-12 HO C"]]
  ],
  149: [
    ["Quercus cerris", ["6-8 HO", "7-8 HO", "8-10 HO C", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "12-14 HO 3xv KL", "16-18 HO 3xv KL", "175/200 MS C", "200/250", "200/250 MS C", "250/300 MS C"]]
  ],
  150: [
    ["Quercus macrocarpa", ["6-8 HO", "80/100 C"]]
  ],
  151: [
    ["Quercus palustris", ["6-8 HO", "12-14 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Quercus palustris 'Green Pillar'", ["12-14 GEV 3xv KL", "25-30 GEV 3xv KL", "30-35 GEV 3xv KL"]]
  ],
  152: [
    ["Quercus petraea", ["8-10 HO C", "10-12 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "80/100 C", "125/150 C"]]
  ],
  153: [
    ["Quercus robur", ["8-10 HO", "8-10 HO C", "10-12 HO", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO C", "18-20 HO C", "20-25 HO C", "125/150 MS C", "150/175 MS C", "175/200 MS C", "200/250"]],
    ["Quercus robur 'Fastigiata Koster'", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 GEV 3xv KL", "200/250"]],
    ["Quercus × bimundorum 'Crimschmidt' (Crimson Spire)", ["25-30 HO 3xv KL", "30-35 HO 3xv KL"]],
    ["Quercus × warei 'Nadler' (Kindred Spirit)", ["20-25 HO 3xv KL"]]
  ],
  154: [
    ["Robinia pseudoacacia 'Bessoniana'", ["6-8 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL"]],
    ["Robinia pseudoacacia 'Frisia'", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Robinia pseudoacacia 'Nyírségi'", ["10-12 HO", "12-14 HO", "14-16 HO"]],
    ["Robinia pseudoacacia 'Unifoliola'", ["8-10 HO", "10-12 HO", "12-14 HO", "14-16 HO"]],
    ["Robinia × margaretta 'Casque Rouge'", ["14-16 HO 3xv KL"]],
    ["Robinia × margaretta 'Pink Cascade'", ["10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL"]]
  ],
  155: [
    ["Salix alba 'Belders'", ["6-8 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "14-16 HO 3xv KL", "16-18 HO C", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "25-30 HO 4xv KL", "30-35 HO 3xv KL"]],
    ["Salix alba", ["14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Salix alba 'Chermesina'", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "18-20 HO KL", "20-25 HO 3xv KL", "25-30 HO 4xv KL", "30-35 HO 4xv KL"]],
    ["Salix alba 'Sericea'", ["14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 4xv KL"]]
  ],
  156: [
    ["Salix pentandra", ["6-8 GEV", "6-8 HO", "175/200", "200/250"]]
  ],
  157: [
    ["Salix × sepulcralis 'Chrysocoma'", ["6-8 HO 1J H250", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 4xv KL", "175/200 1J"]],
    ["Salix babylonica", ["14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 4xv KL", "30-35 HO 4xv KL"]]
  ],
  158: [
    ["Styphnolobium japonicum (Sophora japonica)", ["6-8 HO", "7-8 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "175/200", "200/250"]],
    ["Styphnolobium japonicum 'Regent' (Sophora)", ["8-10 HO"]]
  ],
  159: [
    ["Sorbus aucuparia", ["6-8 HO", "7-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 3xv", "12-14 HO C", "12-14 HO 3xv KL", "14-16 3xv", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "250/300 MS KL", "300/350 MS KL"]],
    ["Sorbus incana", ["6-8 HO"]],
    ["Sorbus aria 'Magnifica'", ["6-8 HO"]],
    ["Sorbus aucuparia 'Autumn Spire'", ["6-8 HO", "8-10 HO KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "300/350 MS KL"]],
    ["Sorbus aucuparia 'Cardinal Royal'", ["6-8 HO"]],
    ["Sorbus aucuparia 'Edulis'", ["6-8 HO", "6-8 KL", "7-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Sorbus commixta 'Dodong'", ["6-8 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "200/250"]],
    ["Sorbus intermedia 'Brouwers'", ["6-8 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Sorbus aria 'Lutescens'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL"]],
    ["Sorbus aucuparia 'Sheerwater Seedling'", ["8-10 HO C", "10-12 HO C", "12-14 HO C", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Sorbus intermedia", ["8-10 HO KL", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "14-16 HO 3xv KL"]],
    ["Sorbus latifolia 'Henk Vink'", ["10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Sorbus × thuringiaca 'Fastigiata'", ["8-10 HO KL", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL"]]
  ],
  160: [
    ["Tetradium daniellii", ["6-8 HO", "10-12 HO", "10-12 HO C", "12-14 HO", "12-14 HO C", "175/200", "175/200 MS KL", "200/250", "250/300 MS KL", "300/350 MS KL"]]
  ],
  161: [
    ["Tilia × europaea 'Euchlora'", ["6-8 HO", "8-10 HO", "8-10 HO KL", "10-12 HO", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250"]],
    ["Tilia × europaea 'Pallida'", ["6-8 HO", "6-8 KL", "7-8 HO", "8-10 HO", "8-10 HO KL", "8-10 HO C", "10-12 HO C", "10-12 HO 3xv KL", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "175/200", "200/250", "200/250 2J"]],
    ["Tilia × flavescens 'Glenleven'", ["6-8 HO", "8-10 HO", "175/200", "200/250"]],
    ["Tilia × europaea 'Zwarte Linde'", ["8-10 HO C", "10-12 HO C", "12-14 HO C", "12-14 HO 3xv KL", "14-16 HO C"]]
  ],
  162: [
    ["Ulmus laevis", ["6-8 HO", "8-10 HO", "10-12 HO", "12-14 HO", "12-14 HO 3xv KL", "14-16 HO", "16-18 HO 3xv KL"]],
    ["Ulmus minor", ["6-8 HO", "6-8 KL", "8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]],
    ["Ulmus 'Clusius'", ["10-12 HO"]],
    ["Ulmus 'Columella'", ["6-8 GEV", "8-10 HO", "10-12 HO", "10-12 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "175/200"]],
    ["Ulmus 'Lutèce'", ["10-12 HO", "12-14 HO", "14-16 3xv", "16-18 3xv", "18-20 3xv"]],
    ["Ulmus 'Vada'", ["6-8 HO", "8-10 HO"]],
    ["Ulmus glabra 'Camperdownii'", ["8-10 ST225", "10-12 ST225"]],
    ["Ulmus glabra 'Pendula'", ["12-14 ST225"]],
    ["Ulmus × hollandica 'Pioneer'", ["8-10 HO", "10-12 HO"]],
    ["Ulmus 'Dodoens'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Ulmus glabra", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Ulmus 'Lobel'", ["12-14 HO 3xv KL", "14-16 HO C", "14-16 HO 3xv KL", "16-18 HO C", "16-18 HO 3xv KL"]],
    ["Ulmus 'Sapporo Autumn Gold'", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "18-20 HO 3xv KL"]]
  ],
  163: [
    ["Zelkova serrata", ["6-8 GEV", "6-8 HO", "8-10 HO", "8-10 HO GEV", "10-12 HO", "12-14 HO", "175/200", "200/250", "200/250 2J", "300/350 MS KL", "350/400 MS KL"]],
    ["Zelkova serrata 'Fastigiata'", ["10-12 HO", "12-14 3xv", "14-16 2xv", "16-18 3xv", "18-20 3xv"]],
    ["Zelkova serrata 'Green Vase'", ["6-8 HO", "10-12 HO", "12-14 HO 3xv KL", "200/250"]]
  ],
  164: [
    ["Abies fraseri", ["20-25 HO 3xv KL"]]
  ],
  165: [
    ["Acer carpinifolium", ["6-8 GEV KL", "8-10 GEV KL"]],
    ["Acer conspicuum 'Red Flamingo'", ["10-12 GEV C"]],
    ["Acer grosseri", ["8-10 HO KL", "10-12 HO 3xv KL"]],
    ["Acer rufinerve", ["12-14 HO C", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL", "400/450 MS KL"]]
  ],
  166: [
    ["Acer monspessulanum", ["12-14 HO 3xv KL"]]
  ],
  167: [
    ["Aesculus × carnea 'Briotii'", ["8-10 HO KL", "12-14 HO 3xv KL"]],
    ["Aesculus hippocastanum", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]]
  ],
  168: [
    ["Alnus incana 'Aurea'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "20-25 HO 3xv KL"]],
    ["Alnus incana", ["14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "25-30 HO 3xv KL"]]
  ],
  169: [
    ["Betula ermanii", ["12-14 HO 3xv KL"]],
    ["Betula ermanii 'Holland'", ["12-14 HO 3xv KL", "14-16 HO 3xv KL"]]
  ],
  170: [
    ["Betula papyrifera", ["12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL"]]
  ],
  171: [
    ["Camassia leichtlinii 'Caerulea'", ["P11"]]
  ],
  172: [
    ["Cedrus atlantica 'Glauca'", ["14-16 GEV 3xv KL", "18-20 GEV 3xv KL"]]
  ],
  173: [
    ["Chamaecyparis lawsoniana 'Ivonne'", ["400/450 SOL KL"]]
  ],
  174: [
    ["Cladrastis kentukea", ["10-12 HO C"]]
  ],
  175: [
    ["Cornus kousa", ["6-8 HO C", "8-10 HO C"]],
    ["Cornus kousa var. chinensis", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  176: [
    ["Cornus mas", ["8-10 HO C", "150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]],
    ["Cornus officinalis", ["6-8 HO C", "10-12 HO C", "150/175 MS C", "175/200 MS C"]]
  ],
  177: [
    ["Corylus avellana 'Purple Umbrella'", ["14-16 HO C", "16-18 HO C"]],
    ["Corylus avellana", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Corylus avellana 'Scooter'", ["150/175 MS C", "175/200 MS C", "200/250 MS C"]],
    ["Corylus avellana 'Red Majestic'", ["40/60 C", "60/80 C", "80/100 C"]]
  ],
  178: [
    ["Cryptomeria japonica", ["12-14 GEV 3xv KL", "14-16 GEV 3xv KL", "16-18 GEV 3xv KL", "18-20 GEV 3xv KL", "20-25 GEV 3xv KL"]]
  ],
  179: [
    ["Cunninghamia lanceolata", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL", "20-25 HO 3xv KL"]]
  ],
  180: [
    ["Elaeagnus × ebbingei", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "150/175 MS C", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "SPL R90x120 C", "SPL R80x180 C", "HEDGE", "BALL"]],
    ["Elaeagnus × ebbingei 'Sweet'n Tart'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL"]],
    ["Elaeagnus × ebbingei 'Compacta'", ["40/60 KL", "60/80 KL"]]
  ],
  181: [
    ["Eucalyptus gunnii", ["16-18 HO C"]]
  ],
  182: [
    ["Gymnocladus dioica", ["10-12 HO 3xv KL", "12-14 HO 3xv KL"]]
  ],
  183: [
    ["Ligustrum japonicum", ["12-14 HO C", "14-16 HO C", "16-18 HO C"]],
    ["Ligustrum vulgare", ["175/200 KL", "200/250 KL"]]
  ],
  184: [
    ["Lindera benzoin", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "12-14 HO C"]]
  ],
  185: [
    ["Maclura pomifera", ["8-10 HO KL", "10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]]
  ],
  186: [
    ["Magnolia acuminata", ["12-14 HO 3xv KL"]],
    ["Magnolia tripetala", ["200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]],
    ["Magnolia virginiana", ["350/400 MS KL"]]
  ],
  187: [
    ["Nyssa sylvatica", ["6-8 KL"]]
  ],
  188: [
    ["Pinus halepensis", ["16-18 HO C", "18-20 HO C"]],
    ["Pinus pinea", ["18-20 HO C", "20-25 HO C", "25-30 HO C"]]
  ],
  189: [
    ["Pinus strobus 'Fastigiata'", ["20-25 HO C"]]
  ],
  190: [
    ["Populus alba", ["12-14 HO C"]],
    ["Populus alba 'Raket'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO 3xv KL"]],
    ["Populus × canescens 'De Moffart'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "16-18 HO 3xv KL", "18-20 HO C", "18-20 HO 3xv KL", "20-25 HO 3xv KL", "20-25 HO C", "25-30 HO 3xv KL"]],
    ["Populus × canescens 'Witte van Haamstede'", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "20-25 HO 3xv KL", "25-30 HO 3xv KL", "30-35 HO 3xv KL"]]
  ],
  191: [
    ["Prunus dulcis (amygdalus)", ["10-12 HO C", "12-14 HO C"]]
  ],
  192: [
    ["Prunus × eminens 'Umbraculifera'", ["10-12 HO C", "14-16 HO C"]]
  ],
  193: [
    ["Quercus acutissima", ["12-14 HO 3xv KL"]],
    ["Quercus dentata", ["25-30 HO 3xv KL"]]
  ],
  194: [
    ["Quercus coccinea", ["10-12 HO 3xv KL", "12-14 HO 3xv KL", "14-16 HO 3xv KL", "300/350 MS KL", "350/400 MS KL"]],
    ["Quercus shumardii", ["20-25 HO 3xv KL"]]
  ],
  195: [
    ["Quercus ilex", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "12-14 HO C", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]]
  ],
  196: [
    ["Quercus suber", ["10-12 HO C", "12-14 HO C", "14-16 HO C", "16-18 HO C", "20-25 HO C", "250/300 MS KL", "300/350 MS KL"]]
  ],
  197: [
    ["Salix caprea", ["8-10 HO C"]]
  ],
  198: [
    ["Sciadopitys verticillata", ["80/100 SOL C", "100/125 SOL C", "125/150 SOL C", "150/175 SOL C", "175/200 SOL C", "200/250 SOL C"]]
  ],
  199: [
    ["Tamarix gallica", ["6-8 HO C", "8-10 HO C", "20-25 HO C"]]
  ],
  200: [
    ["Thuja occidentalis 'Brabant'", ["250/300 KL", "300/350 KL", "350/375 SOL", "400/450 SOL KL"]]
  ],
  201: [
    ["Thuja plicata 'Gelderland'", ["400/450 SOL KL"]],
    ["Thuja plicata 'Martin'", ["300/350 SOL KL", "400/450 SOL KL"]]
  ],
  202: [
    ["Tilia mongolica 'Buda'", ["6-8 HO C", "8-10 HO C", "10-12 HO C", "12-14 HO C"]]
  ],
  203: [
    ["Acacia dealbata", ["400/450 MS KL", "450/500 MS KL"]],
    ["Acacia pravissima", ["200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]]
  ],
  204: [
    ["Acer griseum", ["100/125 MS C", "125/150 MS C"]]
  ],
  205: [
    ["Calycanthus floridus", ["150/175 MS KL", "175/200 MS KL"]]
  ],
  206: [
    ["Carya ovata", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  207: [
    ["Chimonanthus praecox", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  208: [
    ["Clerodendrum trichotomum", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  209: [
    ["Cornus alba 'Aurea'", ["175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]],
    ["Cornus sanguinea 'Midwinter Fire'", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  210: [
    ["Cornus alternifolia", ["200/250 MS C", "250/300 MS C"]],
    ["Cornus florida", ["175/200 MS KL", "200/250 MS KL"]],
    ["Cornus wilsoniana", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL", "300/350 MS KL", "350/400 MS KL"]]
  ],
  211: [
    ["Eucommia ulmoides", ["175/200 MS KL", "200/250 MS KL"]]
  ],
  212: [
    ["Euonymus europaeus", ["150/175 MS C"]]
  ],
  213: [
    ["Euptelea pleiosperma", ["150/175 MS C"]]
  ],
  214: [
    ["Halesia carolina", ["175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  215: [
    ["Heptacodium miconioides", ["175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  216: [
    ["Idesia polycarpa", ["200/250 MS KL", "250/300 MS KL"]]
  ],
  217: [
    ["Laurus nobilis", ["200/250 MS C"]]
  ],
  218: [
    ["Magnolia stellata", ["150/175 MS KL", "150/175 C", "175/200 MS KL", "200/250 MS KL"]]
  ],
  219: [
    ["Physocarpus opulifolius 'Diabolo'", ["200/250 MS KL", "250/300 MS KL", "300/350 MS KL"]]
  ],
  220: [
    ["Pistacia chinensis", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  221: [
    ["Quercus pubescens", ["125/150 MS C", "150/175 MS C", "175/200 MS C", "250/300 MS KL", "300/350 MS KL"]]
  ],
  222: [
    ["Staphylea pinnata", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL"]]
  ],
  223: [
    ["Styrax japonicus", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]]
  ],
  224: [
    ["Viburnum × bodnantense 'Dawn'", ["200/250 MS C"]],
    ["Viburnum lantana", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]],
    ["Viburnum opulus", ["150/175 MS KL", "175/200 MS KL", "200/250 MS KL", "250/300 MS KL"]],
    ["Viburnum opulus 'Roseum'", ["150/175 MS C", "175/200 MS C"]],
    ["Viburnum tinus", ["40/60 KL", "60/80 KL"]]
  ],
  225: [
    ["Zanthoxylum simulans", ["150/175 MS KL", "175/200 MS KL", "200/250 MS C", "200/250 MS KL", "250/300 MS KL"]]
  ],
  226: [
    ["Mahonia × media 'Charity'", ["125/150 C", "150/175 C"]]
  ],
  227: [
    ["Nandina domestica", ["100/125 C", "125/150 C"]]
  ]
};
