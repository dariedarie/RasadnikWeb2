// Centralni SEO podaci - koriste ih React stranice I build skripta (scripts/prerender.mjs).
// Ovaj fajl NE SME imati import-e, jer ga prerender skripta ucitava direktno u Node-u.

export const SITE_URL = 'https://www.plantdgd.ro';
export const SUPPORTED_LANGS = ['ro', 'en', 'de'];
export const DEFAULT_LANG = 'ro';

// URL prefiks za dati jezik ('' za ro, '/en', '/de')
export const getLangPrefix = (lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);

// Gradi putanju za dati jezik od neutralne putanje (npr. '/products/5', 'en' -> '/en/products/5')
export const buildLocalizedPath = (neutralPath, lang) => {
  const prefix = getLangPrefix(lang);
  if (neutralPath === '/') return prefix || '/';
  return `${prefix}${neutralPath}`;
};

// SEO URL-ovi proizvoda: /products/tuia-smaragd (isti slug na svim jezicima: /en/products/tuia-smaragd)
// VAZNO: postojeci slug se ne menja (vec je indeksiran); stari /products/<id> se 301 preusmerava (vercel.json)
export const productSlugs = {
  1: 'tuia-smaragd',
  2: 'tisa-taxus-baccata',
  3: 'pin-negru-pinus-nigra',
  4: 'tuia-orientala-platycladus-orientalis',
  5: 'molid-albastru-picea-pungens-glauca',
  6: 'ienupar-tarator-juniperus-horizontalis',
  7: 'catalpa-bignonioides',
  8: 'magnolia-grandiflora',
  9: 'laurocerasus-prunus-laurocerasus',
  10: 'photinia-red-robin',
  11: 'pennisetum-alopecuroides',
  12: 'bambus',
  13: 'hortensie-hydrangea',
  14: 'iedera-hedera-helix',
  15: 'lonicera-nitida',
  16: 'heuchera',
  17: 'hibiscus-syriacus',
  18: 'spiree-spiraea',
  19: 'pin-mugo-pe-tulpina',
  20: 'bujor-paeonia',
  21: 'ajuga-reptans',
  22: 'astilbe',
  23: 'carex-morrowii-ice-dance',
  24: 'festuca-glauca',
  25: 'crin-de-zi-hemerocallis',
  26: 'hosta',
  27: 'stanjenel-iris-germanica',
  28: 'kniphofia-uvaria',
  29: 'ophiopogon-japonicus',
  30: 'physostegia-virginiana-alba',
  31: 'sedum-angelina',
  32: 'sedum-hybridum',
  33: 'sedum-rupestre-blue',
  34: 'sedum-watson',
  35: 'sedum-spectabile',
  36: 'stachys-byzantina',
  37: 'maslin-olea-europaea',
  38: 'bonsai',
  39: 'chiparos-leyland',
  40: 'gaura-lindheimeri',
  41: 'iberis-sempervirens',
  42: 'liliac-syringa-vulgaris',
  43: 'lagerstroemia-indica',
  44: 'chiparos-italian-cupressus-sempervirens',
  45: 'cires-japonez-prunus-serrulata',
  46: 'artar-japonez-acer-palmatum',
  47: 'palmier-trachycarpus-fortunei',
  48: 'cycas-revoluta',
  49: 'cires-japonez-royal-burgundy-prunus-serrulata',
  50: 'albizia-julibrissin',
  51: 'albizia-julibrissin-multitulpina',
  52: 'tei-cu-frunza-mare-tilia-platyphyllos',
  53: 'tei-pucios-tilia-cordata',
  54: 'tei-argintiu-tilia-tomentosa',
  55: 'pin-silvestru-pinus-sylvestris',
  56: 'stejar-rosu-quercus-rubra',
  57: 'liquidambar-styraciflua',
  58: 'arborele-lalea-liriodendron-tulipifera',
  59: 'artar-crimson-king-acer-platanoides',
  60: 'magnolia-soulangeana',
  61: 'prun-rosu-prunus-cerasifera-pissardii',
  62: 'cimisir-buxus-sempervirens',
  63: 'artar-rosu-acer-rubrum',
  64: 'platan-platanus-acerifolia',
  65: 'salcam-globular-robinia-umbraculifera',
  66: 'mesteacan-betula-pendula',
  67: 'pyracantha-red-column',
  68: 'lavanda-lavandula-angustifolia',
  69: 'potentilla-fruticosa',
  70: 'viola-panseluta',
  71: 'muscata-pelargonium',
  72: 'trandafir-rosa',
  73: 'trandafir-pe-tulpina-rosa',
  74: 'frasin-cu-flori-fraxinus-ornus',
  75: 'carpen-columnar-carpinus-betulus-fastigiata',
  76: 'artar-argintiu-acer-saccharinum',
  77: 'molid-picea-abies',
  78: 'arborele-iudei-cercis-siliquastrum',
  79: 'artar-acer-platanoides',
  80: 'mar-decorativ-malus-floribunda',
  81: 'otetar-rhus-typhina',
  82: 'caryopteris-clandonensis',
  83: 'kerria-japonica',
  84: 'forsythia-intermedia',
  85: 'symphoricarpos-albus',
  86: 'santolina-chamaecyparissus',
  87: 'larice-larix-decidua',
  88: 'ilex-aquifolium',
  89: 'pin-de-himalaya-pinus-wallichiana',
  90: 'pin-mugo-pinus-mugo',
  91: 'pin-negru-brepo-pinus-nigra',
  92: 'plop-piramidal-populus-nigra-italica',
  93: 'geranium-pelinarita',
  94: 'imperata-cylindrica-red-baron',
  95: 'artar-trilobat-acer-buergerianum',
  96: 'jugastru-acer-campestre',
  97: 'artar-freeman-acer-freemanii',
  98: 'artar-negundo-flamingo',
  99: 'artar-pacific-sunset-norwegian-sunset',
  100: 'paltin-de-munte-acer-pseudoplatanus',
  101: 'artar-ginnala-acer-tataricum',
  102: 'artar-acer-zoeschense-annae',
  103: 'arin-italian-alnus-cordata',
  104: 'arin-negru-alnus-glutinosa',
  105: 'arin-alnus-spaethii',
  106: 'amelanchier-arbore',
  107: 'mesteacan-chinezesc-betula-albosinensis-fascination',
  108: 'mesteacan-de-rau-betula-nigra',
  109: 'mesteacan-pufos-betula-pubescens',
  110: 'mesteacan-himalaya-betula-utilis-doorenbos',
  111: 'carpen-carpinus-betulus',
  112: 'carpen-japonez-carpinus-japonica',
  113: 'castan-comestibil-castanea-sativa',
  114: 'sambovina-celtis',
  115: 'cercidiphyllum-japonicum',
  116: 'cercis-canadensis',
  117: 'alun-turcesc-corylus-colurna',
  118: 'paducel-decorativ-crataegus',
  119: 'arborele-batista-davidia-involucrata',
  120: 'fag-fagus-sylvatica',
  121: 'frasin-american-fraxinus-americana',
  122: 'frasin-raywood-fraxinus-angustifolia',
  123: 'frasin-comun-fraxinus-excelsior',
  124: 'frasin-pennsylvanica-summit',
  125: 'ginkgo-biloba',
  126: 'gladita-gleditsia-triacanthos',
  127: 'nuc-negru-juglans-nigra',
  128: 'nuc-juglans-regia',
  129: 'koelreuteria-paniculata',
  130: 'larice-japonez-larix-kaempferi',
  131: 'magnolia-kobus',
  132: 'magnolia-susan',
  133: 'mar-pom-fructifer-malus-domestica',
  134: 'metasequoia-glyptostroboides',
  135: 'dud-alb-morus-alba',
  136: 'carpen-negru-ostrya-carpinifolia',
  137: 'parrotia-persica',
  138: 'phellodendron-amurense',
  139: 'plop-canadian-robusta',
  140: 'plop-tremurator-populus-tremula',
  141: 'cires-prunus-avium',
  142: 'prun-prunus-domestica',
  143: 'malin-prunus-padus',
  144: 'prunus-virginiana-canada-red',
  145: 'pterocarya-fraxinifolia',
  146: 'par-pyrus-communis',
  147: 'par-decorativ-pyrus-calleryana-chanticleer',
  148: 'par-pyrus-salicifolia-pendula',
  149: 'cer-quercus-cerris',
  150: 'stejar-quercus-macrocarpa',
  151: 'stejar-de-mlastina-quercus-palustris',
  152: 'gorun-quercus-petraea',
  153: 'stejar-quercus-robur',
  154: 'salcam-robinia-pseudoacacia',
  155: 'salcie-alba-salix-alba',
  156: 'salcie-salix-pentandra',
  157: 'salcie-pletoasa-salix-chrysocoma',
  158: 'salcam-japonez-styphnolobium-japonicum',
  159: 'scorus-sorbus',
  160: 'tetradium-daniellii',
  161: 'tei-olandez-tilia-europaea',
  162: 'ulm-ulmus',
  163: 'zelkova-serrata',
  164: 'brad-fraser-abies-fraseri',
  165: 'artar-scoarta-de-sarpe-acer-grosseri',
  166: 'artar-de-montpellier-acer-monspessulanum',
  167: 'castan-salbatic-aesculus-hippocastanum',
  168: 'arin-alb-alnus-incana',
  169: 'mesteacan-erman-betula-ermanii',
  170: 'mesteacan-de-hartie-betula-papyrifera',
  171: 'camassia-leichtlinii',
  172: 'cedru-albastru-cedrus-atlantica-glauca',
  173: 'chiparos-lawson-chamaecyparis-lawsoniana',
  174: 'cladrastis-kentukea',
  175: 'corn-japonez-cornus-kousa',
  176: 'corn-cornus-mas',
  177: 'alun-corylus-avellana',
  178: 'cedru-japonez-cryptomeria-japonica',
  179: 'brad-chinezesc-cunninghamia-lanceolata',
  180: 'salcioara-sempervirescenta-elaeagnus-ebbingei',
  181: 'eucalipt-eucalyptus-gunnii',
  182: 'arborele-de-cafea-gymnocladus-dioica',
  183: 'lemn-cainesc-ligustrum',
  184: 'lindera-benzoin',
  185: 'maclura-pomifera',
  186: 'magnolii-americane-magnolia-acuminata',
  187: 'tupelo-nyssa-sylvatica',
  188: 'pin-de-italia-pinus-pinea',
  189: 'pin-strob-columnar-pinus-strobus-fastigiata',
  190: 'plop-alb-populus-alba',
  191: 'migdal-prunus-dulcis',
  192: 'visin-globular-prunus-eminens-umbraculifera',
  193: 'stejari-asiatici-quercus-acutissima',
  194: 'stejar-stacojiu-quercus-coccinea',
  195: 'stejar-verde-quercus-ilex',
  196: 'stejar-de-pluta-quercus-suber',
  197: 'salcie-capreasca-salix-caprea',
  198: 'pin-umbrela-japonez-sciadopitys-verticillata',
  199: 'tamarix-gallica',
  200: 'tuia-brabant-thuja-occidentalis-brabant',
  201: 'tuia-gigantica-thuja-plicata',
  202: 'tei-mongol-tilia-mongolica',
  203: 'mimoza-acacia-dealbata',
  204: 'artar-cu-scoarta-de-hartie-acer-griseum',
  205: 'calycanthus-floridus',
  206: 'hickory-carya-ovata',
  207: 'chimonanthus-praecox',
  208: 'clerodendrum-trichotomum',
  209: 'sanger-decorativ-cornus-alba-sanguinea',
  210: 'corn-american-cornus-florida',
  211: 'eucommia-ulmoides',
  212: 'salba-moale-euonymus-europaeus',
  213: 'euptelea-pleiosperma',
  214: 'halesia-carolina',
  215: 'heptacodium-miconioides',
  216: 'idesia-polycarpa',
  217: 'dafin-laurus-nobilis',
  218: 'magnolie-stelata-magnolia-stellata',
  219: 'physocarpus-opulifolius-diabolo',
  220: 'fistic-chinezesc-pistacia-chinensis',
  221: 'stejar-pufos-quercus-pubescens',
  222: 'clocotis-staphylea-pinnata',
  223: 'styrax-japonicus',
  224: 'calin-viburnum',
  225: 'piper-de-sichuan-zanthoxylum-simulans',
  226: 'mahonia-media-charity',
  227: 'bambus-sacru-nandina-domestica'
};

// Neutralna putanja proizvoda (bez jezickog prefiksa): '/products/tuia-smaragd'
export const productPath = (id) => `/products/${productSlugs[id] || id}`;

// Iz URL parametra (slug ili stari numericki id) vraca id proizvoda
export const productIdFromParam = (param) => {
  const entry = Object.entries(productSlugs).find(([, slug]) => slug === param);
  if (entry) return Number(entry[0]);
  return /^\d+$/.test(param) ? Number(param) : undefined;
};

export const pickLang =(byLang, lang) => byLang[lang] || byLang[(lang || '').slice(0, 2)] || byLang[DEFAULT_LANG];

export const labels = {
  ro: { faqTitle: 'Întrebări frecvente', wholesalePlants: 'Plante en gros', related: 'Produse similare',
    uses: 'Utilizare în proiecte peisagistice', planting: 'Plantare și densitate', care: 'Îngrijire și întreținere' },
  en: { faqTitle: 'Frequently asked questions', wholesalePlants: 'Wholesale plants', related: 'Similar products',
    uses: 'Use in landscaping projects', planting: 'Planting and spacing', care: 'Care and maintenance' },
  de: { faqTitle: 'Häufige Fragen', wholesalePlants: 'Pflanzen im Großhandel', related: 'Ähnliche Produkte',
    uses: 'Verwendung in Landschaftsprojekten', planting: 'Pflanzung und Pflanzabstand', care: 'Pflege' }
};

// Landing stranice po kategorijama - ciljaju glavne kljucne reci ("gard viu en gros" itd.)
// URL je isti slug na svim jezicima: /gard-viu-en-gros, /en/gard-viu-en-gros, /de/gard-viu-en-gros
export const categoryPages = [
  {
    slug: 'gard-viu-en-gros',
    categoryId: 'ziva-ograda',
    image: '/images/tuia-smaragd.jpg',
    content: {
      ro: {
        name: 'Gard viu en gros',
        h1: 'Plante pentru gard viu en gros',
        title: 'Gard Viu En Gros – Tuia, Laurocerasus, Photinia | PlantDGD',
        description: 'Plante pentru gard viu en gros: tuia Smaragd, laurocerasus, Photinia Red Robin, chiparos Leyland, tisă. Cantități mari pentru peisagiști și dezvoltatori. Livrare în România și în toată Europa.',
        intro: [
          'PlantDGD furnizează plante pentru gard viu en gros pentru peisagiști, dezvoltatori imobiliari, centre de grădinărit și primării din România și din toată Europa. Livrăm cantități mari, din loturi uniforme ca înălțime și densitate, astfel încât gardul viu să arate omogen încă de la plantare.',
          'Cele mai cerute specii pentru garduri vii sunt tuia Smaragd (Thuja occidentalis), cu formă columnară îngustă și culoare verde tot anul, laurocerasul (Prunus laurocerasus), cu frunze lucioase și creștere densă, Photinia Red Robin, apreciată pentru lăstarii roșii, chiparosul Leyland, ideal pentru paravânturi înalte, și tisa (Taxus baccata), potrivită pentru garduri vii tunse și zone umbrite.',
          'Pentru fiecare proiect vă recomandăm specia potrivită în funcție de expunere, sol și înălțimea dorită și vă trimitem o ofertă de preț pentru cantitatea exactă de care aveți nevoie.'
        ],
        faq: [
          { q: 'Câte plante de tuia sunt necesare pe metru liniar de gard viu?', a: 'Pentru tuia Smaragd se plantează de regulă 2–3 plante pe metru liniar, în funcție de înălțimea plantelor și de cât de repede doriți un gard viu compact.' },
          { q: 'Care este cea mai bună plantă pentru gard viu cu creștere rapidă?', a: 'Chiparosul Leyland are cea mai rapidă creștere, urmat de laurocerasus și Photinia Red Robin. Tuia Smaragd crește mai lent, dar necesită mai puține tunderi și își păstrează forma îngustă.' },
          { q: 'Când se plantează gardul viu?', a: 'Plantele în ghiveci (container) se pot planta aproape tot anul, cu excepția perioadelor de îngheț și a zilelor foarte călduroase. Primăvara și toamna sunt perioadele optime de plantare.' }
        ]
      },
      en: {
        name: 'Wholesale hedge plants',
        h1: 'Wholesale hedge plants',
        title: 'Wholesale Hedge Plants – Thuja, Cherry Laurel, Photinia | PlantDGD',
        description: 'Wholesale hedge plants: Thuja Smaragd, cherry laurel, Photinia Red Robin, Leyland cypress, yew. Large quantities for landscapers and developers. Delivery across Europe.',
        intro: [
          'PlantDGD supplies wholesale hedge plants to landscapers, property developers, garden centres and municipalities across Europe. We deliver large quantities from batches that are uniform in height and density, so the hedge looks even from the day it is planted.',
          'The most requested hedge species are Thuja Smaragd, with a narrow columnar shape and green colour all year round, cherry laurel (Prunus laurocerasus) with glossy leaves and dense growth, Photinia Red Robin with its red young shoots, Leyland cypress for tall windbreaks, and yew (Taxus baccata) for clipped hedges and shaded areas.',
          'We recommend the right species for each project based on exposure, soil and desired height, and send you a quote for the exact quantity you need.'
        ],
        faq: [
          { q: 'How many thuja plants are needed per metre of hedge?', a: 'For Thuja Smaragd, 2–3 plants per linear metre are usually planted, depending on plant height and how quickly you want a dense hedge.' },
          { q: 'Which hedge plant grows fastest?', a: 'Leyland cypress grows fastest, followed by cherry laurel and Photinia Red Robin. Thuja Smaragd grows more slowly but needs less trimming and keeps its narrow shape.' },
          { q: 'When should a hedge be planted?', a: 'Container plants can be planted almost all year round, except during frost and very hot days. Spring and autumn are the best planting seasons.' }
        ]
      },
      de: {
        name: 'Heckenpflanzen im Großhandel',
        h1: 'Heckenpflanzen im Großhandel',
        title: 'Heckenpflanzen Großhandel – Thuja, Kirschlorbeer, Photinia | PlantDGD',
        description: 'Heckenpflanzen im Großhandel: Thuja Smaragd, Kirschlorbeer, Photinia Red Robin, Leylandzypresse, Eibe. Große Mengen für Landschaftsgärtner. Lieferung in ganz Europa.',
        intro: [
          'PlantDGD liefert Heckenpflanzen im Großhandel an Landschaftsgärtner, Bauträger, Gartencenter und Gemeinden in ganz Europa. Wir liefern große Mengen aus Partien mit einheitlicher Höhe und Dichte, damit die Hecke vom ersten Tag an gleichmäßig wirkt.',
          'Die gefragtesten Heckenpflanzen sind Thuja Smaragd mit schmaler Säulenform und ganzjährig grüner Farbe, Kirschlorbeer (Prunus laurocerasus) mit glänzendem Laub und dichtem Wuchs, Photinia Red Robin mit roten Austrieben, Leylandzypresse für hohe Windschutzhecken sowie Eibe (Taxus baccata) für Formhecken und schattige Lagen.',
          'Wir empfehlen für jedes Projekt die passende Art je nach Lage, Boden und gewünschter Höhe und senden Ihnen ein Angebot für genau die benötigte Menge.'
        ],
        faq: [
          { q: 'Wie viele Thujen braucht man pro Meter Hecke?', a: 'Bei Thuja Smaragd pflanzt man in der Regel 2–3 Pflanzen pro laufendem Meter, abhängig von der Pflanzenhöhe und wie schnell die Hecke dicht werden soll.' },
          { q: 'Welche Heckenpflanze wächst am schnellsten?', a: 'Die Leylandzypresse wächst am schnellsten, gefolgt von Kirschlorbeer und Photinia Red Robin. Thuja Smaragd wächst langsamer, braucht aber weniger Schnitt.' },
          { q: 'Wann pflanzt man eine Hecke?', a: 'Containerpflanzen können fast das ganze Jahr gepflanzt werden, außer bei Frost und großer Hitze. Frühling und Herbst sind ideal.' }
        ]
      }
    }
  },
  {
    slug: 'conifere-en-gros',
    categoryId: 'cetinari',
    image: '/images/chiparos-leyland.jpg',
    content: {
      ro: {
        name: 'Conifere en gros',
        h1: 'Conifere en gros',
        title: 'Conifere En Gros – Tuia, Pin, Molid, Tisă | PlantDGD',
        description: 'Conifere en gros pentru peisagistică: tuia Smaragd, tuia orientală, pin negru, molid albastru, tisă, ienupăr, chiparos Leyland și italian. Prețuri angro, livrare în România și export în Europa.',
        intro: [
          'Coniferele sunt baza oricărui proiect peisagistic: rămân verzi tot anul, sunt rezistente și necesită puțină întreținere. PlantDGD livrează conifere en gros pentru amenajarea parcurilor, ansamblurilor rezidențiale, spațiilor comerciale și grădinilor private.',
          'În oferta noastră găsiți tuia Smaragd și tuia orientală pentru garduri vii, pin negru (Pinus nigra) și molid albastru (Picea pungens \'Glauca\') ca arbori solitari, chiparos italian (Cupressus sempervirens) pentru aliniamente în stil mediteranean, pin mugo pe tulpină pentru accente decorative, tisă (Taxus baccata) pentru forme tunse și ienupăr târâtor (Juniperus horizontalis) pentru acoperirea solului, a taluzurilor și a grădinilor cu pietre.',
          'Plantele sunt selecționate pe loturi, cu înălțimi uniforme, și sunt pregătite pentru transport astfel încât să ajungă în stare perfectă la destinație.'
        ],
        faq: [
          { q: 'Ce conifere sunt potrivite pentru garduri vii?', a: 'Tuia Smaragd, tuia orientală, chiparosul Leyland și tisa sunt cele mai folosite conifere pentru garduri vii. Alegerea depinde de înălțimea dorită, de expunere și de bugetul proiectului.' },
          { q: 'Ce conifere rezistă la secetă?', a: 'Pinul negru și ienupărul târâtor tolerează bine seceta și solurile sărace, de aceea sunt potrivite pentru spații publice și taluzuri cu întreținere redusă.' },
          { q: 'Livrați conifere în cantități mari?', a: 'Da. Livrăm conifere en gros în România și în toată Europa, cu transport adaptat plantelor vii. Cantitatea minimă diferă în funcție de specie și dimensiune – cereți o ofertă.' }
        ]
      },
      en: {
        name: 'Wholesale conifers',
        h1: 'Wholesale conifers',
        title: 'Wholesale Conifers – Thuja, Pine, Spruce, Yew | PlantDGD',
        description: 'Wholesale conifers for landscaping: Thuja Smaragd, oriental thuja, black pine, blue spruce, yew, juniper, Leyland and Italian cypress. Wholesale prices, delivery across Europe.',
        intro: [
          'Conifers are the backbone of every landscaping project: they stay green all year, are hardy and need little maintenance. PlantDGD supplies wholesale conifers for parks, residential developments, commercial areas and private gardens.',
          'Our range includes Thuja Smaragd and oriental thuja for hedges, black pine (Pinus nigra) and blue spruce (Picea pungens \'Glauca\') as solitary trees, Italian cypress (Cupressus sempervirens) for Mediterranean-style rows, mugo pine on stem for decorative accents, yew (Taxus baccata) for topiary and creeping juniper (Juniperus horizontalis) as ground cover for slopes and rock gardens.',
          'Plants are selected in batches of uniform height and prepared for transport so they arrive in perfect condition.'
        ],
        faq: [
          { q: 'Which conifers are suitable for hedges?', a: 'Thuja Smaragd, oriental thuja, Leyland cypress and yew are the most used conifers for hedges. The choice depends on desired height, exposure and budget.' },
          { q: 'Which conifers tolerate drought?', a: 'Black pine and creeping juniper tolerate drought and poor soils well, which makes them ideal for low-maintenance public areas and slopes.' },
          { q: 'Do you deliver conifers in large quantities?', a: 'Yes. We deliver wholesale conifers throughout Europe with transport suited to live plants. Minimum quantities depend on species and size – ask for a quote.' }
        ]
      },
      de: {
        name: 'Koniferen im Großhandel',
        h1: 'Koniferen im Großhandel',
        title: 'Koniferen Großhandel – Thuja, Kiefer, Fichte, Eibe | PlantDGD',
        description: 'Koniferen im Großhandel: Thuja Smaragd, Schwarzkiefer, Blaufichte, Eibe, Wacholder, Leyland- und Säulenzypresse. Großhandelspreise, Lieferung in ganz Europa.',
        intro: [
          'Koniferen sind das Grundgerüst jedes Landschaftsprojekts: ganzjährig grün, robust und pflegeleicht. PlantDGD liefert Koniferen im Großhandel für Parks, Wohnanlagen, Gewerbeflächen und Privatgärten.',
          'Unser Sortiment umfasst Thuja Smaragd und Morgenländischen Lebensbaum für Hecken, Schwarzkiefer (Pinus nigra) und Blaufichte (Picea pungens \'Glauca\') als Solitärbäume, Säulenzypresse (Cupressus sempervirens) für mediterrane Reihen, Bergkiefer auf Stamm als Blickfang, Eibe (Taxus baccata) für Formschnitt und Kriechwacholder (Juniperus horizontalis) als Bodendecker für Böschungen und Steingärten.',
          'Die Pflanzen werden in Partien mit einheitlicher Höhe ausgewählt und transportgerecht vorbereitet.'
        ],
        faq: [
          { q: 'Welche Koniferen eignen sich für Hecken?', a: 'Thuja Smaragd, Morgenländischer Lebensbaum, Leylandzypresse und Eibe sind die gängigsten Heckenkoniferen.' },
          { q: 'Welche Koniferen vertragen Trockenheit?', a: 'Schwarzkiefer und Kriechwacholder vertragen Trockenheit und magere Böden gut.' },
          { q: 'Liefern Sie Koniferen in großen Mengen?', a: 'Ja, wir liefern Koniferen im Großhandel in ganz Europa. Mindestmengen hängen von Art und Größe ab – fragen Sie ein Angebot an.' }
        ]
      }
    }
  },
  {
    slug: 'arbori-ornamentali-en-gros',
    categoryId: 'liscari',
    image: '/images/catalpa-bignonioides.jpg',
    content: {
      ro: {
        name: 'Arbori ornamentali en gros',
        h1: 'Arbori ornamentali en gros',
        title: 'Arbori Ornamentali En Gros – Catalpa, Arțar Japonez, Magnolia | PlantDGD',
        description: 'Arbori ornamentali en gros: tei, stejar roșu, arțar Crimson King, catalpa, cireș japonez, magnolie, arborele lalea, Liquidambar, Albizia. Pentru parcuri, aliniamente și proiecte peisagistice.',
        intro: [
          'Arborii ornamentali dau structură și umbră oricărui spațiu verde. PlantDGD furnizează arbori ornamentali en gros pentru parcuri, aliniamente stradale, curți de școli, ansambluri rezidențiale și grădini private.',
          'Catalpa (Catalpa bignonioides) este un arbore de umbră cu frunze mari și flori albe vara, potrivit pentru bulevarde și spații publice. Magnolia grandiflora rămâne verde și iarna și are flori mari, parfumate. Arțarul japonez (Acer palmatum) și cireșul japonez (Prunus serrulata) sunt accente decorative spectaculoase, iar măslinul și palmierul aduc un aer mediteranean teraselor și curților interioare. Laurocerasul și Photinia Red Robin creează rapid perdele verzi dense. Pentru aliniamente și parcuri oferim și tei (Tilia cordata, Tilia platyphyllos, Tilia tomentosa), stejar roșu, arțar \'Crimson King\', arborele lalea, arborele de ambră (Liquidambar), Albizia și Magnolia soulangeana.',
          'Vă ajutăm să alegeți speciile potrivite pentru clima și solul din zona proiectului și organizăm transportul plantelor până la locația dvs.'
        ],
        faq: [
          { q: 'Ce arbori ornamentali sunt potriviți pentru aliniamente stradale?', a: 'Catalpa este des folosită pentru bulevarde și parcuri datorită coroanei largi și a toleranței la condițiile urbane. Pentru alte specii, cereți-ne o recomandare pentru proiectul dvs.' },
          { q: 'Măslinul rezistă iarna în România?', a: 'Măslinul rezistă la temperaturi de până la aproximativ -10°C. În zonele cu ierni aspre se recomandă cultivarea în ghiveci mare și protecția pe timpul iernii.' },
          { q: 'Livrați arbori până la locația proiectului?', a: 'Da, organizăm transportul plantelor până la locația proiectului, oriunde în România sau în Europa.' }
        ]
      },
      en: {
        name: 'Wholesale ornamental trees',
        h1: 'Wholesale ornamental trees',
        title: 'Wholesale Ornamental Trees – Catalpa, Japanese Maple, Magnolia | PlantDGD',
        description: 'Wholesale ornamental trees: catalpa, Magnolia grandiflora, Japanese maple, Japanese cherry, olive, palm, cherry laurel, Photinia. For parks, avenues and landscaping projects.',
        intro: [
          'Ornamental trees give structure and shade to every green space. PlantDGD supplies wholesale ornamental trees for parks, avenues, school yards, residential developments and private gardens.',
          'Catalpa (Catalpa bignonioides) is a shade tree with large leaves and white summer flowers, ideal for boulevards and public spaces. Magnolia grandiflora stays green in winter and has large fragrant flowers. Japanese maple (Acer palmatum) and Japanese cherry (Prunus serrulata) are striking focal points, while olive trees and palms bring a Mediterranean feel to terraces and courtyards. Cherry laurel and Photinia Red Robin quickly create dense green screens. For avenues and parks we also offer limes (Tilia cordata, Tilia platyphyllos, Tilia tomentosa), red oak, Norway maple \'Crimson King\', tulip tree, sweetgum (Liquidambar), Albizia and Magnolia soulangeana.',
          'We help you choose species suited to the climate and soil of your project and arrange transport to your site.'
        ],
        faq: [
          { q: 'Which ornamental trees suit street plantings?', a: 'Catalpa is widely used for boulevards and parks thanks to its broad crown and tolerance of urban conditions.' },
          { q: 'Can olive trees survive cold winters?', a: 'Olive trees tolerate temperatures down to about -10°C. In regions with harsh winters, large containers and winter protection are recommended.' },
          { q: 'Do you deliver trees to the project site?', a: 'Yes, we arrange transport of plants to your project site anywhere in Europe.' }
        ]
      },
      de: {
        name: 'Zierbäume im Großhandel',
        h1: 'Zierbäume im Großhandel',
        title: 'Zierbäume Großhandel – Trompetenbaum, Fächerahorn, Magnolie | PlantDGD',
        description: 'Zierbäume im Großhandel: Trompetenbaum, Magnolia grandiflora, Fächerahorn, Japanische Kirsche, Olivenbaum, Palme, Kirschlorbeer. Für Parks, Alleen und Landschaftsprojekte.',
        intro: [
          'Zierbäume geben jeder Grünfläche Struktur und Schatten. PlantDGD liefert Zierbäume im Großhandel für Parks, Alleen, Schulhöfe, Wohnanlagen und Privatgärten.',
          'Der Trompetenbaum (Catalpa bignonioides) ist ein Schattenbaum mit großen Blättern und weißen Sommerblüten. Magnolia grandiflora bleibt im Winter grün und hat große, duftende Blüten. Fächerahorn (Acer palmatum) und Japanische Kirsche (Prunus serrulata) sind attraktive Blickfänge, Olivenbaum und Palme bringen mediterranes Flair auf Terrassen. Kirschlorbeer und Photinia Red Robin bilden schnell dichten Sichtschutz. Für Alleen und Parks bieten wir außerdem Linden (Tilia cordata, Tilia platyphyllos, Tilia tomentosa), Roteiche, Spitzahorn \'Crimson King\', Tulpenbaum, Amberbaum (Liquidambar), Albizia und Magnolia soulangeana.',
          'Wir helfen Ihnen bei der Auswahl passender Arten und organisieren den Transport bis zu Ihrem Projektstandort.'
        ],
        faq: [
          { q: 'Welche Zierbäume eignen sich für Straßenpflanzungen?', a: 'Der Trompetenbaum wird dank seiner breiten Krone und Stadtklimatoleranz häufig für Alleen und Parks verwendet.' },
          { q: 'Übersteht der Olivenbaum kalte Winter?', a: 'Olivenbäume vertragen Temperaturen bis etwa -10°C. In Regionen mit strengen Wintern empfehlen sich große Kübel und Winterschutz.' },
          { q: 'Liefern Sie bis zur Baustelle?', a: 'Ja, wir organisieren den Transport bis zu Ihrem Projektstandort in ganz Europa.' }
        ]
      }
    }
  },
  {
    slug: 'arbusti-ornamentali-en-gros',
    categoryId: 'siblje',
    image: '/images/hortensie-hydrangea.jpg',
    content: {
      ro: {
        name: 'Arbuști ornamentali en gros',
        h1: 'Arbuști ornamentali en gros',
        title: 'Arbuști Ornamentali En Gros – Hortensie, Liliac, Spiree | PlantDGD',
        description: 'Arbuști ornamentali en gros: hortensie, liliac, lagerstroemia, hibiscus de grădină, spiree, Lonicera nitida, bujor, heuchera, iederă. Prețuri angro pentru peisagiști și centre de grădinărit.',
        intro: [
          'Arbuștii ornamentali completează amenajările peisagistice cu flori, culoare și textură. PlantDGD livrează arbuști ornamentali en gros pentru peisagiști, centre de grădinărit și proiecte rezidențiale sau publice.',
          'Hortensia, liliacul (Syringa vulgaris), lagerstroemia și hibiscusul de grădină (Hibiscus syriacus) înfloresc abundent, spireea este rezistentă și ușor de întreținut, Lonicera nitida formează borduri și garduri vii joase, iar bujorul este una dintre cele mai apreciate flori de grădină. Heuchera și iedera (Hedera helix) sunt soluții excelente pentru zonele umbrite, iar iarba-vulpii (Pennisetum alopecuroides) aduce mișcare și textură în grădinile moderne.',
          'Combinați arbuștii cu conifere și plante perene pentru amenajări decorative tot anul – vă ajutăm cu recomandări pentru fiecare proiect.'
        ],
        faq: [
          { q: 'Ce arbuști ornamentali sunt potriviți pentru zone umbrite?', a: 'Heuchera, iedera (Hedera helix) și hortensia se dezvoltă bine la semiumbră. Pentru umbră deasă recomandăm iedera și plante perene precum hosta.' },
          { q: 'Ce arbuști pot folosi pentru borduri joase?', a: 'Lonicera nitida și spireea sunt ideale pentru borduri și garduri vii joase, deoarece suportă bine tunderea și au creștere compactă.' },
          { q: 'Vindeți arbuști și către centre de grădinărit?', a: 'Da, colaborăm cu centre de grădinărit și magazine de profil din România și din Europa, cu prețuri angro pentru comenzi recurente.' }
        ]
      },
      en: {
        name: 'Wholesale ornamental shrubs',
        h1: 'Wholesale ornamental shrubs',
        title: 'Wholesale Ornamental Shrubs – Hydrangea, Lilac, Spiraea | PlantDGD',
        description: 'Wholesale ornamental shrubs: hydrangea, lilac, crape myrtle, rose of Sharon, spiraea, Lonicera nitida, peony, heuchera, ivy. Wholesale prices for landscapers and garden centres.',
        intro: [
          'Ornamental shrubs add flowers, colour and texture to landscaping projects. PlantDGD supplies wholesale ornamental shrubs to landscapers, garden centres and residential or public projects.',
          'Hydrangea, lilac (Syringa vulgaris), crape myrtle (Lagerstroemia) and rose of Sharon (Hibiscus syriacus) flower abundantly, spiraea is hardy and easy to maintain, Lonicera nitida forms low borders and hedges, and peony is one of the most loved garden flowers. Heuchera and ivy (Hedera helix) are excellent for shaded areas, while fountain grass (Pennisetum alopecuroides) adds movement to modern gardens.',
          'Combine shrubs with conifers and perennials for year-round interest – we are happy to advise on every project.'
        ],
        faq: [
          { q: 'Which shrubs suit shaded areas?', a: 'Heuchera, ivy and hydrangea do well in partial shade. For deep shade we recommend ivy and perennials such as hosta.' },
          { q: 'Which shrubs work for low borders?', a: 'Lonicera nitida and spiraea are ideal for low borders and hedges as they tolerate trimming and grow compactly.' },
          { q: 'Do you supply garden centres?', a: 'Yes, we work with garden centres and specialist shops, with wholesale prices for recurring orders.' }
        ]
      },
      de: {
        name: 'Ziersträucher im Großhandel',
        h1: 'Ziersträucher im Großhandel',
        title: 'Ziersträucher Großhandel – Hortensie, Flieder, Spiraea | PlantDGD',
        description: 'Ziersträucher im Großhandel: Hortensie, Flieder, Kreppmyrte, Garteneibisch, Spiraea, Lonicera nitida, Pfingstrose, Heuchera, Efeu. Großhandelspreise für Landschaftsgärtner.',
        intro: [
          'Ziersträucher bringen Blüten, Farbe und Struktur in jede Grünanlage. PlantDGD liefert Ziersträucher im Großhandel an Landschaftsgärtner, Gartencenter sowie Wohn- und öffentliche Projekte.',
          'Hortensie, Flieder (Syringa vulgaris), Kreppmyrte (Lagerstroemia) und Garteneibisch (Hibiscus syriacus) blühen üppig, Spiraea ist robust und pflegeleicht, Lonicera nitida eignet sich für niedrige Einfassungen und die Pfingstrose gehört zu den beliebtesten Gartenblumen. Heuchera und Efeu (Hedera helix) sind ideal für schattige Bereiche, Lampenputzergras (Pennisetum alopecuroides) bringt Bewegung in moderne Gärten.',
          'Kombinieren Sie Sträucher mit Koniferen und Stauden – wir beraten Sie gerne.'
        ],
        faq: [
          { q: 'Welche Sträucher eignen sich für Schatten?', a: 'Heuchera, Efeu und Hortensie gedeihen im Halbschatten. Für tiefen Schatten empfehlen wir Efeu und Stauden wie Hosta.' },
          { q: 'Welche Sträucher eignen sich für niedrige Einfassungen?', a: 'Lonicera nitida und Spiraea sind schnittverträglich und wachsen kompakt.' },
          { q: 'Beliefern Sie Gartencenter?', a: 'Ja, wir arbeiten mit Gartencentern zusammen – mit Großhandelspreisen für wiederkehrende Bestellungen.' }
        ]
      }
    }
  },
  {
    slug: 'plante-perene-en-gros',
    categoryId: 'perene',
    image: '/images/hosta.jpg',
    content: {
      ro: {
        name: 'Plante perene en gros',
        h1: 'Plante perene en gros',
        title: 'Plante Perene En Gros – Sedum, Hosta, Astilbe | PlantDGD',
        description: 'Plante perene en gros: sedum, hosta, astilbe, crin de zi, iris, gaura, iberis, Festuca glauca, Carex, ajuga. Pentru peisagiști și centre de grădinărit din România și Europa.',
        intro: [
          'Plantele perene revin în fiecare an și reduc costurile de întreținere ale unei amenajări. PlantDGD oferă plante perene en gros pentru rabate, grădini cu pietre, acoperiri verzi, spații publice și grădini private.',
          'Pentru zone însorite și uscate recomandăm speciile de sedum (iarbă grasă), păiușul albastru (Festuca glauca), urechea mielului (Stachys byzantina), torța de foc (Kniphofia uvaria) și gaura. Pentru semiumbră și umbră sunt potrivite hosta, astilbe, ajuga și Ophiopogon japonicus. Crinul de zi (Hemerocallis), stânjenelul (Iris germanica) și iberisul sunt specii robuste, cu înflorire bogată.',
          'Livrăm perenele în cantități mari, pregătite pentru plantare, cu transport în România și în toată Europa.'
        ],
        faq: [
          { q: 'Ce plante perene sunt potrivite pentru acoperirea solului?', a: 'Sedum, ajuga (Ajuga reptans), iberis și Ophiopogon japonicus acoperă rapid solul și reduc apariția buruienilor.' },
          { q: 'Ce plante perene rezistă la secetă?', a: 'Speciile de sedum, Festuca glauca, Stachys byzantina și Kniphofia uvaria tolerează bine seceta și sunt potrivite pentru amenajări cu întreținere redusă.' },
          { q: 'Care este cantitatea minimă de comandă pentru plante perene?', a: 'Cantitatea minimă diferă în funcție de specie. Trimiteți-ne lista de plante și cantitățile dorite, iar noi vă răspundem cu o ofertă personalizată.' }
        ]
      },
      en: {
        name: 'Wholesale perennials',
        h1: 'Wholesale perennial plants',
        title: 'Wholesale Perennials – Sedum, Hosta, Astilbe | PlantDGD',
        description: 'Wholesale perennial plants: sedum, hosta, astilbe, daylily, iris, gaura, iberis, Festuca glauca, Carex, ajuga. For landscapers and garden centres.',
        intro: [
          'Perennials come back every year and reduce maintenance costs. PlantDGD offers wholesale perennials for borders, rock gardens, green roofs, public spaces and private gardens.',
          'For sunny, dry areas we recommend sedum, blue fescue (Festuca glauca), lamb\'s ear (Stachys byzantina), red hot poker (Kniphofia uvaria) and gaura. For partial and full shade, hosta, astilbe, ajuga and Ophiopogon japonicus are ideal. Daylily (Hemerocallis), bearded iris (Iris germanica) and iberis are robust, free-flowering species.',
          'We deliver perennials in large quantities, ready for planting, throughout Europe.'
        ],
        faq: [
          { q: 'Which perennials work as ground cover?', a: 'Sedum, ajuga, iberis and Ophiopogon japonicus cover the ground quickly and suppress weeds.' },
          { q: 'Which perennials are drought tolerant?', a: 'Sedum, Festuca glauca, Stachys byzantina and Kniphofia uvaria tolerate drought well.' },
          { q: 'What is the minimum order for perennials?', a: 'It depends on the species. Send us your plant list and quantities and we will reply with a tailored quote.' }
        ]
      },
      de: {
        name: 'Stauden im Großhandel',
        h1: 'Stauden im Großhandel',
        title: 'Stauden Großhandel – Sedum, Hosta, Astilbe | PlantDGD',
        description: 'Stauden im Großhandel: Sedum, Hosta, Astilbe, Taglilie, Iris, Gaura, Schleifenblume, Blauschwingel, Segge, Günsel. Für Landschaftsgärtner und Gartencenter.',
        intro: [
          'Stauden kommen jedes Jahr wieder und senken die Pflegekosten. PlantDGD bietet Stauden im Großhandel für Beete, Steingärten, Dachbegrünungen, öffentliche Flächen und Privatgärten.',
          'Für sonnige, trockene Lagen empfehlen wir Sedum, Blauschwingel (Festuca glauca), Woll-Ziest (Stachys byzantina), Fackellilie (Kniphofia uvaria) und Gaura. Für Halbschatten und Schatten eignen sich Hosta, Astilbe, Günsel und Ophiopogon japonicus. Taglilie (Hemerocallis), Bart-Iris (Iris germanica) und Schleifenblume (Iberis) sind robust und blühfreudig.',
          'Wir liefern Stauden in großen Mengen, pflanzfertig, in ganz Europa.'
        ],
        faq: [
          { q: 'Welche Stauden eignen sich als Bodendecker?', a: 'Sedum, Günsel (Ajuga reptans), Schleifenblume und Ophiopogon japonicus decken den Boden schnell ab.' },
          { q: 'Welche Stauden sind trockenheitsverträglich?', a: 'Sedum, Festuca glauca, Stachys byzantina und Kniphofia uvaria vertragen Trockenheit gut.' },
          { q: 'Gibt es eine Mindestbestellmenge?', a: 'Das hängt von der Art ab. Senden Sie uns Ihre Pflanzenliste und wir erstellen ein individuelles Angebot.' }
        ]
      }
    }
  }
];

// Tematske landing stranice (kolekcije) - ciljaju B2B pretrage po nameni, ne po kategoriji
// ("Alleebäume Großhandel", "multi-stem trees wholesale"...). Proizvodi su zadati listom id-jeva,
// vodiči listom slugova. Ista putanja na svim jezicima: /arbori-de-aliniament-en-gros, /en/..., /de/...
export const collectionPages = [
  {
    slug: 'arbori-de-aliniament-en-gros',
    image: '/images/platan-platanus-acerifolia.jpg',
    productIds: [52, 53, 54, 161, 202, 64, 79, 96, 100, 97, 59, 63, 111, 75, 117, 125, 126, 147, 158, 163, 162, 114, 149, 153, 56, 151, 167, 65, 74, 122, 124, 129, 57, 58, 136, 138, 192, 154],
    guides: ['arbori-pentru-aliniamente-stradale', 'arbori-columnari-pentru-strazi-inguste', 'specificatii-arbori-licitatii-publice'],
    content: {
      ro: {
        name: 'Arbori de aliniament en gros',
        h1: 'Arbori de aliniament en gros pentru străzi, bulevarde și parcuri',
        title: 'Arbori de Aliniament En Gros – Tei, Arțar, Platan | PlantDGD',
        description: 'Arbori de aliniament en gros cu tulpină formată, cu balot sau în container: tei, arțar, platan, carpen, ginkgo, gledicia, Pyrus Chanticleer. Pentru primării, antreprenori și licitații, livrare în toată Europa.',
        intro: [
          'Arborii de aliniament trebuie să aibă trunchi drept, coroană formată la înălțimea corectă și un sistem radicular compact, pregătit pentru plantarea în spațiul urban. PlantDGD furnizează arbori de aliniament en gros pentru primării, antreprenori de spații verzi, dezvoltatori imobiliari și firme de peisagistică din toată Europa.',
          'Arborii sunt aprovizionați la comandă de la pepiniere partenere din Europa, în dimensiunile cerute în proiect: circumferința trunchiului (de exemplu 10-12, 14-16 sau 18-20 cm măsurată la 1 m), înălțimea tulpinii până la coroană și tipul de livrare – cu balot în plasă de sârmă sau în container. Pentru fiecare specie vedeți pe pagina produsului soiurile și dimensiunile disponibile la comandă.',
          'Cele mai folosite specii pentru străzi sunt teiul (Tilia cordata \'Greenspire\', Tilia tomentosa, Tilia × europaea), arțarul (Acer platanoides, Acer campestre, Acer × freemanii), platanul, carpenul columnar, ginkgo, gledicia fără spini, părul ornamental Chanticleer, salcâmul japonez (Styphnolobium) și zelkova. Pentru străzi înguste recomandăm forme columnare, iar pentru bulevarde largi arbori cu coroană amplă.'
        ],
        faq: [
          { q: 'Ce dimensiune de arbori de aliniament se folosește în proiectele publice?', a: 'În proiectele urbane se cer de obicei arbori cu circumferința trunchiului de 12-14 sau 14-16 cm, cu tulpina liberă de cel puțin 1,8-2,2 m și cu balot. Pentru rezultat imediat se pot livra și exemplare de 18-20 cm sau mai mari.' },
          { q: 'Puteți livra arborii conform caietului de sarcini dintr-o licitație?', a: 'Da. Trimiteți-ne lista din caietul de sarcini (specie, soi, circumferință, înălțimea tulpinii, tip de balot) și vă confirmăm ce putem aproviziona și în ce termen, împreună cu documentele fitosanitare.' },
          { q: 'Când se livrează arborii de aliniament cu balot?', a: 'Arborii cu balot se scot și se livrează în repaus vegetativ, toamna (din octombrie) și primăvara (până în aprilie). Arborii în container pot fi livrați și în afara acestor perioade.' },
          { q: 'Livrați arbori de aliniament și în afara României?', a: 'Da, livrăm arbori de aliniament en gros în toată Europa, cu camionul, direct la șantier sau la depozitul dumneavoastră.' }
        ]
      },
      en: {
        name: 'Wholesale avenue & street trees',
        h1: 'Wholesale avenue and street trees for cities, roads and parks',
        title: 'Wholesale Street & Avenue Trees – Lime, Maple, Plane | PlantDGD',
        description: 'Wholesale avenue and street trees, standard trees with root ball or in containers: lime, maple, plane, hornbeam, ginkgo, honey locust, Pyrus Chanticleer. For municipalities, contractors and tenders across Europe.',
        intro: [
          'Avenue trees need a straight trunk, a crown formed at the right clear-stem height and a compact root system ready for planting in urban conditions. PlantDGD supplies wholesale avenue and street trees to municipalities, green-space contractors, property developers and landscaping companies across Europe.',
          'Trees are sourced to order from partner nurseries across Europe in the sizes specified for your project: trunk girth (for example 10-12, 14-16 or 18-20 cm measured at 1 m), clear-stem height and delivery type – wire-basket root ball or container. Each product page lists the cultivars and sizes available to order.',
          'The most used street trees are lime (Tilia cordata \'Greenspire\', Tilia tomentosa, Tilia × europaea), maple (Acer platanoides, Acer campestre, Acer × freemanii), London plane, columnar hornbeam, ginkgo, thornless honey locust, ornamental pear Chanticleer, Japanese pagoda tree (Styphnolobium) and zelkova. For narrow streets we recommend columnar forms, for wide boulevards trees with a broad crown.'
        ],
        faq: [
          { q: 'What size of avenue tree is used in public projects?', a: 'Urban projects usually specify trees with a trunk girth of 12-14 or 14-16 cm, a clear stem of at least 1.8-2.2 m and a root ball. For instant effect, 18-20 cm and larger specimens can also be supplied.' },
          { q: 'Can you supply trees to a public tender specification?', a: 'Yes. Send us the tender list (species, cultivar, girth, clear-stem height, root-ball type) and we will confirm what we can source and when, together with the phytosanitary documents.' },
          { q: 'When are root-balled avenue trees delivered?', a: 'Root-balled trees are lifted and delivered while dormant, in autumn (from October) and spring (until April). Container trees can also be delivered outside these periods.' },
          { q: 'Which countries do you deliver avenue trees to?', a: 'We deliver wholesale avenue trees across Europe by truck, directly to the site or to your depot.' }
        ]
      },
      de: {
        name: 'Alleebäume im Großhandel',
        h1: 'Alleebäume im Großhandel für Straßen, Alleen und Parks',
        title: 'Alleebäume Großhandel – Linde, Ahorn, Platane | PlantDGD',
        description: 'Alleebäume im Großhandel, Hochstämme mit Drahtballen oder im Container: Linde, Ahorn, Platane, Hainbuche, Ginkgo, Gleditschie, Pyrus Chanticleer. Für Kommunen, GaLaBau und Ausschreibungen in ganz Europa.',
        intro: [
          'Alleebäume brauchen einen geraden Stamm, eine auf der richtigen Stammhöhe aufgebaute Krone und einen kompakten Wurzelballen für den Straßenstandort. PlantDGD liefert Alleebäume im Großhandel an Kommunen, Garten- und Landschaftsbaubetriebe, Bauträger und Planungsbüros in ganz Europa.',
          'Die Bäume werden auf Bestellung von Partnerbaumschulen in ganz Europa bezogen – in den Größen Ihres Leistungsverzeichnisses: Stammumfang (z. B. 10-12, 14-16 oder 18-20 cm, gemessen in 1 m Höhe), Stammhöhe und Ware – mit Drahtballen oder im Container. Auf jeder Produktseite finden Sie die lieferbaren Sorten und Größen.',
          'Die gängigsten Straßenbäume sind Linde (Tilia cordata \'Greenspire\', Tilia tomentosa, Tilia × europaea), Ahorn (Acer platanoides, Acer campestre, Acer × freemanii), Platane, Säulen-Hainbuche, Ginkgo, dornenlose Gleditschie, Chinesische Wildbirne \'Chanticleer\', Schnurbaum (Styphnolobium) und Zelkove. Für schmale Straßen empfehlen wir Säulenformen, für breite Alleen großkronige Bäume.'
        ],
        faq: [
          { q: 'Welche Größe haben Alleebäume in öffentlichen Projekten?', a: 'Üblich sind Hochstämme mit Stammumfang 12-14 oder 14-16 cm, Stammhöhe mindestens 1,8-2,2 m, mit Ballen. Für sofortige Wirkung können auch 18-20 cm und stärkere Qualitäten geliefert werden.' },
          { q: 'Liefern Sie nach Leistungsverzeichnis einer Ausschreibung?', a: 'Ja. Senden Sie uns das Leistungsverzeichnis (Art, Sorte, Stammumfang, Stammhöhe, Ballenart) – wir bestätigen, was wir beschaffen können und zu welchem Termin, inklusive Pflanzenpass.' },
          { q: 'Wann werden Alleebäume mit Ballen geliefert?', a: 'Ballenware wird in der Vegetationsruhe gerodet und geliefert, im Herbst (ab Oktober) und im Frühjahr (bis April). Containerbäume sind auch außerhalb dieser Zeiten lieferbar.' },
          { q: 'In welche Länder liefern Sie Alleebäume?', a: 'Wir liefern Alleebäume im Großhandel per Lkw in ganz Europa, direkt auf die Baustelle oder an Ihren Betriebshof.' }
        ]
      }
    }
  },
  {
    slug: 'arbori-multitulpina-en-gros',
    image: '/images/albizia-julibrissin-multitulpina.jpg',
    productIds: [51, 204, 175, 214, 223, 137, 106, 220, 186, 112, 110, 165, 115, 116, 78, 43, 45, 50, 57, 60, 61, 63, 80, 96, 105, 111, 120, 125, 126, 129, 132, 138, 149, 153, 159, 160, 163, 176, 177, 194, 203, 210, 211, 213, 216, 217, 218, 221],
    guides: ['arbori-multitulpina-peisagistica', 'arbori-cu-scoarta-decorativa', 'arbori-mici-pentru-gradini-mici'],
    content: {
      ro: {
        name: 'Arbori multitulpină en gros',
        h1: 'Arbori multitulpină en gros pentru peisagistică',
        title: 'Arbori Multitulpină En Gros – Amelanchier, Acer, Parrotia | PlantDGD',
        description: 'Arbori multitulpină en gros pentru curți interioare, grădini moderne și proiecte de peisagistică: Amelanchier, Acer griseum, Parrotia, Cornus kousa, mesteacăn, Albizia, Lagerstroemia. Livrare în toată Europa.',
        intro: [
          'Arborii multitulpină (cu mai multe trunchiuri pornite de la bază) sunt elementul preferat al arhitecților peisagiști pentru curți interioare, terase, grădini moderne și spații comerciale. Au aspect natural, sculptural, și oferă efect imediat chiar și în spații mici.',
          'PlantDGD aprovizionează la comandă, de la pepiniere partenere din Europa, peste 40 de specii disponibile în formă multitulpină, în înălțimi de la 150-175 cm până la exemplare solitare de peste 4 m. Pe pagina fiecărui produs găsiți soiurile și dimensiunile marcate „multitulpină”.',
          'Printre cele mai cerute sunt Amelanchier, Parrotia persica, arțarul cu scoarță de hârtie (Acer griseum), arțarii cu scoarță de șarpe, Cornus kousa, mesteacănul Doorenbos cu scoarță albă, Albizia, Lagerstroemia, magnoliile, Cercis și carpenul japonez. Scoarța decorativă, înflorirea și colorația de toamnă fac din ei puncte de atracție în orice anotimp.'
        ],
        faq: [
          { q: 'Ce înseamnă arbore multitulpină?', a: 'Este un arbore format în pepinieră cu 3 până la 7 trunchiuri care pornesc de la bază sau de la mică înălțime. În listele de stoc apare de obicei cu codul „MS” (multi-stem).' },
          { q: 'Ce dimensiuni au arborii multitulpină?', a: 'Se specifică prin înălțimea totală (de exemplu 200-250 cm sau 300-350 cm) și, uneori, prin numărul de tulpini. Se livrează cu balot în plasă de sârmă sau în container mare.' },
          { q: 'Sunt potriviți arborii multitulpină pentru curți interioare și terase?', a: 'Da. Speciile cu dimensiuni moderate, precum Amelanchier, Cornus kousa, Acer griseum sau Parrotia, sunt ideale pentru curți interioare, grădini pe acoperiș și terase, în jardiniere mari.' }
        ]
      },
      en: {
        name: 'Wholesale multi-stem trees',
        h1: 'Wholesale multi-stem trees for landscaping',
        title: 'Wholesale Multi-Stem Trees – Amelanchier, Acer, Parrotia | PlantDGD',
        description: 'Wholesale multi-stem trees for courtyards, modern gardens and landscape projects: Amelanchier, Acer griseum, Parrotia, Cornus kousa, birch, Albizia, Lagerstroemia. Delivery across Europe.',
        intro: [
          'Multi-stem trees (with several trunks rising from the base) are a favourite of landscape architects for courtyards, terraces, modern gardens and commercial spaces. They look natural and sculptural and give instant impact even in small spaces.',
          'PlantDGD sources to order, from partner nurseries across Europe, more than 40 species available as multi-stems, from 150-175 cm up to specimen trees over 4 m tall. Each product page lists the cultivars and sizes marked "multi-stem".',
          'Among the most requested are Amelanchier, Persian ironwood (Parrotia persica), paperbark maple (Acer griseum), snakebark maples, Cornus kousa, white-barked Himalayan birch, Albizia, Lagerstroemia, magnolias, Cercis and Japanese hornbeam. Decorative bark, flowers and autumn colour make them focal points in every season.'
        ],
        faq: [
          { q: 'What is a multi-stem tree?', a: 'A tree trained in the nursery with 3 to 7 trunks starting at or near ground level. In stock lists it is usually marked "MS" (multi-stem).' },
          { q: 'How are multi-stem trees sized?', a: 'By total height (for example 200-250 cm or 300-350 cm) and sometimes by number of stems. They are supplied with a wire-basket root ball or in large containers.' },
          { q: 'Are multi-stem trees suitable for courtyards and roof terraces?', a: 'Yes. Moderate-sized species such as Amelanchier, Cornus kousa, Acer griseum or Parrotia are ideal for courtyards, roof gardens and terraces in large planters.' }
        ]
      },
      de: {
        name: 'Mehrstämmige Bäume im Großhandel',
        h1: 'Mehrstämmige Bäume im Großhandel für den Landschaftsbau',
        title: 'Mehrstämmige Bäume Großhandel – Felsenbirne, Ahorn, Parrotie | PlantDGD',
        description: 'Mehrstämmige Bäume (Mehrstämmer) im Großhandel für Innenhöfe, moderne Gärten und Landschaftsprojekte: Felsenbirne, Zimtahorn, Parrotie, Cornus kousa, Birke, Albizia, Lagerstroemia. Lieferung in ganz Europa.',
        intro: [
          'Mehrstämmige Bäume (mit mehreren Stämmen ab der Basis) sind bei Landschaftsarchitekten für Innenhöfe, Terrassen, moderne Gärten und Gewerbeflächen besonders beliebt. Sie wirken natürlich und skulptural und sorgen auch auf kleinen Flächen für sofortige Wirkung.',
          'PlantDGD beschafft auf Bestellung bei Partnerbaumschulen in ganz Europa über 40 Arten als Mehrstämmer, von 150-175 cm bis zu Solitären über 4 m. Auf jeder Produktseite finden Sie die als „mehrstämmig“ gekennzeichneten Sorten und Größen.',
          'Besonders gefragt sind Felsenbirne (Amelanchier), Parrotie (Parrotia persica), Zimtahorn (Acer griseum), Schlangenhautahorne, Cornus kousa, weißrindige Himalaya-Birke, Albizia, Lagerstroemia, Magnolien, Judasbaum und Japanische Hainbuche. Zierrinde, Blüte und Herbstfärbung machen sie zu ganzjährigen Blickfängen.'
        ],
        faq: [
          { q: 'Was ist ein mehrstämmiger Baum?', a: 'Ein in der Baumschule mit 3 bis 7 Stämmen ab Boden oder knapp darüber aufgebauter Baum. In Bestandslisten meist als „MS“ (multi-stem) gekennzeichnet.' },
          { q: 'Wie werden Mehrstämmer sortiert?', a: 'Nach Gesamthöhe (z. B. 200-250 cm oder 300-350 cm), teils auch nach Anzahl der Stämme. Lieferung mit Drahtballen oder in großen Containern.' },
          { q: 'Eignen sich Mehrstämmer für Innenhöfe und Dachterrassen?', a: 'Ja. Mittelgroße Arten wie Felsenbirne, Cornus kousa, Zimtahorn oder Parrotie sind ideal für Innenhöfe, Dachgärten und Terrassen in großen Pflanzgefäßen.' }
        ]
      }
    }
  },
  {
    slug: 'arbori-rezistenti-clima-en-gros',
    image: '/images/fistic-chinezesc-pistacia-chinensis.jpg',
    productIds: [114, 126, 158, 129, 220, 166, 96, 95, 149, 221, 193, 195, 196, 64, 125, 74, 163, 117, 136, 137, 54, 122, 185, 182, 199, 188, 162],
    guides: ['arbori-rezistenti-la-seceta-si-caldura', 'arbori-pentru-zone-de-coasta-si-vant', 'plante-rezistente-la-seceta-spatii-verzi'],
    content: {
      ro: {
        name: 'Arbori rezistenți la climă en gros',
        h1: 'Arbori rezistenți la secetă și căldură en gros',
        title: 'Arbori Rezistenți la Secetă și Căldură En Gros | PlantDGD',
        description: 'Arbori rezistenți la secetă, căldură și condiții urbane, en gros: sâmbovină, gledicia, salcâm japonez, Koelreuteria, fistic chinezesc, arțar de Montpellier, stejar pufos, ginkgo. Pentru orașe și proiecte în toată Europa.',
        intro: [
          'Verile tot mai calde și mai secetoase schimbă alegerea speciilor în spațiile verzi. Orașele din toată Europa înlocuiesc speciile sensibile cu „arbori de climă” – specii care tolerează seceta, căldura reflectată de asfalt, solurile compactate și sarea de pe drumuri.',
          'PlantDGD aprovizionează la comandă, de la pepiniere partenere din Europa, arbori testați în condiții urbane dificile: sâmbovina (Celtis), gledicia fără spini, salcâmul japonez (Styphnolobium japonicum), Koelreuteria paniculata, fisticul chinezesc (Pistacia chinensis), arțarul de Montpellier și arțarul de câmp, stejarul pufos, cerul, stejarul de plută, ginkgo, alunul turcesc, carpenul negru (Ostrya) și Parrotia.',
          'Vă ajutăm să alegeți speciile potrivite pentru clima și solul proiectului dumneavoastră – de la zonele continentale cu ierni geroase până la litoralul mediteranean.'
        ],
        faq: [
          { q: 'Ce sunt „arborii de climă”?', a: 'Sunt specii care suportă bine seceta, temperaturile ridicate și condițiile urbane, recomandate pentru plantările noi în orașe. În Germania sunt cunoscuți ca „Klimabäume” și apar în listele oficiale de specii recomandate pentru străzi.' },
          { q: 'Care sunt cei mai rezistenți arbori la secetă pentru străzi?', a: 'Sâmbovina, gledicia, salcâmul japonez, Koelreuteria, arțarul de câmp, carpenul negru, ginkgo și alunul turcesc sunt printre cei mai folosiți arbori de aliniament rezistenți la secetă.' },
          { q: 'Rezistă acești arbori și la ger?', a: 'Majoritatea speciilor din această selecție rezistă la geruri de -20°C sau mai mult. Excepție fac speciile mediteraneene (stejarul de plută, stejarul de stâncă, pinul de Alep), recomandate pentru zone cu ierni blânde.' }
        ]
      },
      en: {
        name: 'Wholesale climate-resilient trees',
        h1: 'Wholesale drought and heat tolerant trees',
        title: 'Wholesale Climate-Resilient Trees – Drought & Heat Tolerant | PlantDGD',
        description: 'Wholesale drought, heat and urban tolerant trees: hackberry, honey locust, pagoda tree, Koelreuteria, Chinese pistache, Montpellier maple, downy oak, ginkgo. For cities and projects across Europe.',
        intro: [
          'Hotter, drier summers are changing species choice in green spaces. Cities across Europe are replacing sensitive species with climate-resilient trees – species that tolerate drought, heat reflected from paving, compacted soils and road salt.',
          'PlantDGD sources to order, from partner nurseries across Europe, trees proven in difficult urban conditions: hackberry (Celtis), thornless honey locust, Japanese pagoda tree (Styphnolobium japonicum), golden rain tree (Koelreuteria paniculata), Chinese pistache, Montpellier and field maple, downy oak, Turkey oak, cork oak, ginkgo, Turkish hazel, hop hornbeam (Ostrya) and Parrotia.',
          'We help you choose species suited to the climate and soil of your project – from continental regions with hard winters to the Mediterranean coast.'
        ],
        faq: [
          { q: 'What are climate-resilient trees?', a: 'Species that cope well with drought, high temperatures and urban conditions, recommended for new city plantings. In Germany they are known as "Klimabäume" and appear on official street-tree recommendation lists.' },
          { q: 'Which street trees are most drought tolerant?', a: 'Hackberry, honey locust, pagoda tree, Koelreuteria, field maple, hop hornbeam, ginkgo and Turkish hazel are among the most used drought-tolerant avenue trees.' },
          { q: 'Are these trees also frost hardy?', a: 'Most species in this selection tolerate frosts of -20°C or lower. Exceptions are Mediterranean species (cork oak, holm oak, Aleppo pine), recommended for regions with mild winters.' }
        ]
      },
      de: {
        name: 'Klimabäume im Großhandel',
        h1: 'Klimabäume im Großhandel – trockenheits- und hitzeverträglich',
        title: 'Klimabäume Großhandel – trockenheitsverträgliche Bäume | PlantDGD',
        description: 'Klimabäume im Großhandel: Zürgelbaum, Gleditschie, Schnurbaum, Blasenesche, Pistazie, Französischer Ahorn, Flaumeiche, Ginkgo. Trockenheits- und hitzeverträglich, für Städte und Projekte in ganz Europa.',
        intro: [
          'Heißere und trockenere Sommer verändern die Artenwahl im öffentlichen Grün. Städte in ganz Europa ersetzen empfindliche Arten durch Klimabäume – Arten, die Trockenheit, Hitze über versiegelten Flächen, verdichtete Böden und Streusalz vertragen.',
          'PlantDGD beschafft auf Bestellung bei Partnerbaumschulen in ganz Europa Bäume, die sich unter schwierigen Stadtbedingungen bewährt haben: Zürgelbaum (Celtis), dornenlose Gleditschie, Schnurbaum (Styphnolobium japonicum), Blasenesche (Koelreuteria paniculata), Chinesische Pistazie, Französischer Ahorn und Feldahorn, Flaumeiche, Zerreiche, Korkeiche, Ginkgo, Baumhasel, Hopfenbuche (Ostrya) und Parrotie.',
          'Wir helfen Ihnen bei der Auswahl passender Arten für Klima und Boden Ihres Projekts – vom kontinentalen Klima mit strengen Wintern bis zur Mittelmeerküste.'
        ],
        faq: [
          { q: 'Was sind Klimabäume?', a: 'Baumarten, die Trockenheit, hohe Temperaturen und Stadtklima gut vertragen und für Neupflanzungen in Städten empfohlen werden, z. B. in der GALK-Straßenbaumliste.' },
          { q: 'Welche Straßenbäume sind am trockenheitsverträglichsten?', a: 'Zürgelbaum, Gleditschie, Schnurbaum, Blasenesche, Feldahorn, Hopfenbuche, Ginkgo und Baumhasel gehören zu den meistverwendeten trockenheitsverträglichen Alleebäumen.' },
          { q: 'Sind diese Bäume auch frosthart?', a: 'Die meisten Arten dieser Auswahl vertragen Fröste von -20°C und mehr. Ausnahmen sind mediterrane Arten (Korkeiche, Steineiche, Aleppo-Kiefer), die für Regionen mit milden Wintern empfohlen werden.' }
        ]
      }
    }
  },
  {
    slug: 'pomi-fructiferi-en-gros',
    image: '/images/mar-pom-fructifer-malus-domestica.jpg',
    productIds: [133, 142, 146, 141, 191, 128, 113, 177, 135, 176],
    guides: ['arbori-meliferi-pentru-albine', 'plante-cu-balot-sau-in-container'],
    content: {
      ro: {
        name: 'Pomi fructiferi en gros',
        h1: 'Pomi fructiferi en gros pentru livezi urbane, parcuri și grădini',
        title: 'Pomi Fructiferi En Gros – Măr, Păr, Prun, Cireș, Nuc | PlantDGD',
        description: 'Pomi fructiferi en gros, cu tulpină înaltă sau semi-înaltă: măr, păr, prun, cireș, migdal, nuc, castan comestibil, alun, dud, corn. Pentru livezi urbane, școli, parcuri și centre de grădinărit din toată Europa.',
        intro: [
          'Pomii fructiferi sunt tot mai prezenți în proiectele de spații verzi: livezi urbane, curți de școli și grădinițe, parcuri publice, ansambluri rezidențiale și grădini comunitare. PlantDGD furnizează pomi fructiferi en gros pentru peisagiști, primării, centre de grădinărit și dezvoltatori din toată Europa.',
          'Aprovizionăm la comandă, de la pepiniere partenere din Europa, pomi cu tulpină înaltă (standard) și semi-înaltă, potriviți pentru spații publice, precum și exemplare mai mari pentru efect imediat: măr, păr, prun, cireș, migdal, nuc, castan comestibil, alun, dud și corn. Soiurile și dimensiunile disponibile la comandă sunt afișate pe pagina fiecărui produs.',
          'Pentru livezile urbane vă recomandăm combinații de soiuri care se polenizează reciproc și care înfloresc eșalonat – sunt și o sursă valoroasă de hrană pentru albine.'
        ],
        faq: [
          { q: 'Ce formă de pom fructifer este potrivită pentru spații publice?', a: 'Pentru parcuri, școli și străzi se folosesc pomi cu tulpină înaltă (coroana începe la 1,8-2 m), care permit trecerea pietonilor și întreținerea ușoară a gazonului.' },
          { q: 'Când se plantează pomii fructiferi?', a: 'Pomii cu rădăcină nudă sau cu balot se plantează în repaus vegetativ, toamna și primăvara devreme. Pomii în container pot fi plantați aproape tot anul.' },
          { q: 'Livrați pomi fructiferi către centre de grădinărit?', a: 'Da, livrăm pomi fructiferi en gros centrelor de grădinărit și magazinelor de profil din toată Europa. Trimiteți-ne lista de soiuri și cantitățile pentru o ofertă.' }
        ]
      },
      en: {
        name: 'Wholesale fruit trees',
        h1: 'Wholesale fruit trees for urban orchards, parks and gardens',
        title: 'Wholesale Fruit Trees – Apple, Pear, Plum, Cherry, Walnut | PlantDGD',
        description: 'Wholesale fruit trees, standard and half-standard: apple, pear, plum, cherry, almond, walnut, sweet chestnut, hazel, mulberry, cornelian cherry. For urban orchards, schools, parks and garden centres across Europe.',
        intro: [
          'Fruit trees are increasingly part of green-space projects: urban orchards, school and kindergarten grounds, public parks, residential developments and community gardens. PlantDGD supplies wholesale fruit trees to landscapers, municipalities, garden centres and developers across Europe.',
          'We source to order, from partner nurseries across Europe, standard and half-standard trees suitable for public spaces, as well as larger specimens for instant effect: apple, pear, plum, cherry, almond, walnut, sweet chestnut, hazel, mulberry and cornelian cherry. The cultivars and sizes available to order are shown on each product page.',
          'For urban orchards we recommend combinations of cultivars that pollinate each other and flower in succession – they are also a valuable food source for bees.'
        ],
        faq: [
          { q: 'Which fruit tree form suits public spaces?', a: 'Parks, schools and streets use standard trees (crown starting at 1.8-2 m), which allow pedestrian access and easy mowing underneath.' },
          { q: 'When are fruit trees planted?', a: 'Bare-root and root-balled trees are planted while dormant, in autumn and early spring. Container trees can be planted almost all year round.' },
          { q: 'Do you supply fruit trees to garden centres?', a: 'Yes, we supply wholesale fruit trees to garden centres and specialist retailers across Europe. Send us your cultivar list and quantities for a quote.' }
        ]
      },
      de: {
        name: 'Obstbäume im Großhandel',
        h1: 'Obstbäume im Großhandel für Stadtobstwiesen, Parks und Gärten',
        title: 'Obstbäume Großhandel – Apfel, Birne, Pflaume, Kirsche, Walnuss | PlantDGD',
        description: 'Obstbäume im Großhandel als Hochstamm und Halbstamm: Apfel, Birne, Pflaume, Kirsche, Mandel, Walnuss, Esskastanie, Hasel, Maulbeere, Kornelkirsche. Für Stadtobstwiesen, Schulen, Parks und Gartencenter in ganz Europa.',
        intro: [
          'Obstbäume werden in Grünprojekten immer beliebter: Stadtobstwiesen, Schul- und Kitagelände, öffentliche Parks, Wohnanlagen und Gemeinschaftsgärten. PlantDGD liefert Obstbäume im Großhandel an Landschaftsgärtner, Kommunen, Gartencenter und Bauträger in ganz Europa.',
          'Wir beschaffen auf Bestellung bei Partnerbaumschulen in ganz Europa Hoch- und Halbstämme für öffentliche Flächen sowie größere Qualitäten für sofortige Wirkung: Apfel, Birne, Pflaume, Kirsche, Mandel, Walnuss, Esskastanie, Hasel, Maulbeere und Kornelkirsche. Die lieferbaren Sorten und Größen stehen auf jeder Produktseite.',
          'Für Stadtobstwiesen empfehlen wir Sortenkombinationen, die sich gegenseitig befruchten und nacheinander blühen – zugleich eine wertvolle Bienenweide.'
        ],
        faq: [
          { q: 'Welche Obstbaumform eignet sich für öffentliche Flächen?', a: 'In Parks, an Schulen und Straßen werden Hochstämme (Kronenansatz bei 1,8-2 m) verwendet – sie ermöglichen Durchgang und einfaches Mähen.' },
          { q: 'Wann werden Obstbäume gepflanzt?', a: 'Wurzelnackte und Ballenware wird in der Vegetationsruhe gepflanzt, im Herbst und zeitigen Frühjahr. Containerware fast ganzjährig.' },
          { q: 'Beliefern Sie Gartencenter mit Obstbäumen?', a: 'Ja, wir liefern Obstbäume im Großhandel an Gartencenter und Fachhändler in ganz Europa. Senden Sie uns Ihre Sortenliste und Mengen für ein Angebot.' }
        ]
      }
    }
  }
];

export const collectionProducts = (page, products) => page.productIds.map(id => products.find(p => p.id === id)).filter(Boolean);

export const getCategoryPageByCategoryId = (categoryId) => categoryPages.find(c => c.categoryId === categoryId);
export const productInCategory = (product, categoryId) => (product.categories || [product.category]).includes(categoryId);

// Tekstualni SEO sadrzaj i FAQ za pocetnu stranu (vidljiv na stranici + FAQPage schema)
// Stranica o izvozu u Evropu - ista putanja na svim jezicima: /export-plante-europa, /en/..., /de/...
export const exportPage = {
  slug: "export-plante-europa",
  images: ["/images/plantdgd-arbori-ornamentali-cu-balot-transport.jpg", "/images/chiparos-leyland.jpg"],
  content: {
    ro: {
      name: "Export în Europa",
      h1: "Export de plante ornamentale en gros în toată Europa",
      title: "Export Plante Ornamentale En Gros în Europa | PlantDGD",
      description: "PlantDGD exportă plante ornamentale en gros în toată Europa: conifere, gard viu, arbori și arbuști cu balot sau în container. Pașaport fitosanitar UE, transport cu camionul, ofertă în RO/EN/DE.",
      imageAlt: ["Arbori ornamentali cu balot pregătiți pentru transport", "Chiparos Leyland în container (ghiveci), pregătit pentru livrare en gros"],
      intro: [
        "PlantDGD S.R.L. este o firmă din Timișoara, România, specializată în vânzarea en gros de plante ornamentale pentru clienți din toată Europa: firme de peisagistică, centre de grădinărit, dezvoltatori imobiliari, antreprenori de spații verzi și administrații publice.",
        "Livrăm conifere, plante pentru gard viu, arbori de aliniament, arbuști și plante perene în cantități mari, cu transport cu camionul direct la adresa dumneavoastră. Comunicăm în română, engleză și germană."
      ],
      sections: [
        { h2: "Cum funcționează o comandă de export", ol: [
          "Ne trimiteți lista de plante: specia, înălțimea sau circumferința trunchiului, tipul (balot sau container), cantitatea și țara/orașul de livrare.",
          "Vă trimitem oferta cu disponibilitatea plantelor și costul transportului până la destinație.",
          "După confirmarea comenzii stabilim împreună data încărcării și a livrării.",
          "Plantele sunt pregătite, încărcate și protejate pentru transportul pe distanțe lungi și ajung la dumneavoastră însoțite de documentele necesare."
        ] },
        { h2: "Documente și transport", ul: [
          "Pașaport fitosanitar UE pentru plantele livrate în țările Uniunii Europene, conform cerințelor legale.",
          "Documente de transport internațional (CMR) și factură pentru fiecare livrare.",
          "Pentru țările din afara Uniunii Europene vă informăm din timp despre documentele fitosanitare și vamale necesare pentru destinația dumneavoastră.",
          "Transport cu camionul; pentru export, cea mai avantajoasă variantă este un camion complet, în care puteți combina mai multe specii și dimensiuni."
        ] },
        { h2: "Ce plante exportăm", p: [
          "Cele mai cerute la export sunt plantele pentru gard viu (tuia Smaragd, laurocerasus, Photinia, chiparos Leyland), coniferele (pin negru, molid, tisă, ienupăr), arborii de aliniament cu balot (tei, arțar, platan, carpen) și arbuștii ornamentali. Vedeți catalogul complet și categoriile de mai jos.",
          "Perioadele optime pentru livrarea plantelor cu balot sunt toamna și primăvara. Plantele în container pot fi livrate aproape tot anul, cu excepția perioadelor de îngheț puternic și de caniculă."
        ] }
      ],
      faq: [
        { q: "În ce țări livrați plante?", a: "Livrăm plante ornamentale en gros în țările Uniunii Europene, precum și în alte țări din Europa, în funcție de cerințele fitosanitare și vamale ale țării de destinație. Spuneți-ne unde trebuie livrate plantele și vă trimitem oferta cu transport inclus." },
        { q: "Care este cantitatea minimă pentru export?", a: "Vindem doar en gros. Pentru livrările în străinătate, cel mai eficient este un camion complet sau o comandă combinată din mai multe specii; vă spunem ce cantitate este rentabilă pentru destinația dumneavoastră." },
        { q: "Plantele sunt însoțite de pașaport fitosanitar?", a: "Da. Plantele livrate în Uniunea Europeană sunt însoțite de pașaportul fitosanitar UE, iar pentru destinațiile din afara UE vă informăm despre documentele suplimentare necesare." },
        { q: "În ce limbă pot comunica și primi oferta?", a: "Puteți comunica cu noi și primi oferta în română, engleză sau germană." }
      ]
    },
    en: {
      name: "Export to Europe",
      h1: "Wholesale ornamental plants – export across Europe",
      title: "Wholesale Plant Export Across Europe | PlantDGD",
      description: "PlantDGD exports wholesale ornamental plants across Europe: conifers, hedge plants, root-balled and container trees and shrubs. EU plant passport, truck transport, quotes in EN/DE/RO.",
      imageAlt: ["Root-balled ornamental trees ready for transport", "Leyland cypress in containers (pots), ready for wholesale delivery"],
      intro: [
        "PlantDGD S.R.L. is a company based in Timișoara, Romania, specialising in wholesale ornamental plants for customers across Europe: landscaping companies, garden centres, property developers, green-space contractors and public authorities.",
        "We supply conifers, hedge plants, avenue trees, shrubs and perennials in large quantities, delivered by truck directly to your address. We communicate in English, German and Romanian."
      ],
      sections: [
        { h2: "How an export order works", ol: [
          "Send us your plant list: species, height or trunk girth, type (root ball or container), quantity and delivery country/city.",
          "We send you a quote with plant availability and the cost of transport to your destination.",
          "Once the order is confirmed, we agree the loading and delivery date together.",
          "The plants are prepared, loaded and protected for long-distance transport and arrive with the required documents."
        ] },
        { h2: "Documents and transport", ul: [
          "EU plant passport for plants delivered within the European Union, as required by law.",
          "International transport documents (CMR) and an invoice for every delivery.",
          "For countries outside the European Union we inform you in advance about the phytosanitary and customs documents required for your destination.",
          "Transport by truck; for export, a full truckload is the most cost-effective option, and you can combine several species and sizes in it."
        ] },
        { h2: "Which plants we export", p: [
          "The most requested export plants are hedge plants (Thuja Smaragd, cherry laurel, Photinia, Leyland cypress), conifers (black pine, spruce, yew, juniper), root-balled avenue trees (lime, maple, plane, hornbeam) and ornamental shrubs. See the full catalogue and the categories below.",
          "The best periods for delivering root-balled plants are autumn and spring. Container plants can be delivered almost all year round, except during hard frost and heatwaves."
        ] }
      ],
      faq: [
        { q: "Which countries do you deliver to?", a: "We deliver wholesale ornamental plants to European Union countries and to other European countries, depending on the phytosanitary and customs requirements of the destination. Tell us where the plants need to go and we will send you a quote including transport." },
        { q: "What is the minimum quantity for export?", a: "We sell wholesale only. For deliveries abroad a full truckload or a combined order of several species is the most efficient; we will tell you what quantity is cost-effective for your destination." },
        { q: "Do the plants come with a plant passport?", a: "Yes. Plants delivered within the European Union come with the EU plant passport, and for destinations outside the EU we inform you about any additional documents required." },
        { q: "In which language can I communicate and receive the quote?", a: "You can communicate with us and receive your quote in English, German or Romanian." }
      ]
    },
    de: {
      name: "Export nach Europa",
      h1: "Zierpflanzen im Großhandel – Export in ganz Europa",
      title: "Pflanzen-Export im Großhandel – ganz Europa | PlantDGD",
      description: "PlantDGD exportiert Zierpflanzen im Großhandel in ganz Europa: Koniferen, Heckenpflanzen, Bäume und Sträucher mit Ballen oder im Container. EU-Pflanzenpass, Lkw-Transport, Angebot auf Deutsch.",
      imageAlt: ["Zierbäume mit Ballen, bereit für den Transport", "Leylandzypressen im Container (Topf), bereit für die Großhandelslieferung"],
      intro: [
        "PlantDGD S.R.L. ist ein Unternehmen mit Sitz in Timișoara (Rumänien), spezialisiert auf den Großhandel mit Zierpflanzen für Kunden in ganz Europa: Garten- und Landschaftsbaufirmen, Gartencenter, Bauträger, Grünflächenunternehmen und öffentliche Auftraggeber.",
        "Wir liefern Koniferen, Heckenpflanzen, Alleebäume, Sträucher und Stauden in großen Mengen per Lkw direkt an Ihre Adresse. Wir kommunizieren auf Deutsch, Englisch und Rumänisch."
      ],
      sections: [
        { h2: "So läuft ein Exportauftrag ab", ol: [
          "Senden Sie uns Ihre Pflanzenliste: Art, Höhe oder Stammumfang, Ware (Ballen oder Container), Menge sowie Lieferland/-ort.",
          "Wir senden Ihnen ein Angebot mit Verfügbarkeit und den Transportkosten bis zu Ihrem Bestimmungsort.",
          "Nach der Auftragsbestätigung vereinbaren wir gemeinsam den Verlade- und Liefertermin.",
          "Die Pflanzen werden vorbereitet, verladen und für den Langstreckentransport geschützt und kommen mit den erforderlichen Dokumenten bei Ihnen an."
        ] },
        { h2: "Dokumente und Transport", ul: [
          "EU-Pflanzenpass für Pflanzen, die innerhalb der Europäischen Union geliefert werden, gemäß den gesetzlichen Vorgaben.",
          "Internationale Frachtpapiere (CMR) und Rechnung für jede Lieferung.",
          "Für Länder außerhalb der Europäischen Union informieren wir Sie rechtzeitig über die für Ihr Bestimmungsland erforderlichen Pflanzengesundheits- und Zolldokumente.",
          "Transport per Lkw; für den Export ist eine komplette Lkw-Ladung am günstigsten, in der Sie mehrere Arten und Größen kombinieren können."
        ] },
        { h2: "Welche Pflanzen wir exportieren", p: [
          "Am gefragtesten im Export sind Heckenpflanzen (Thuja Smaragd, Kirschlorbeer, Photinia, Leylandzypresse), Koniferen (Schwarzkiefer, Fichte, Eibe, Wacholder), Alleebäume mit Ballen (Linde, Ahorn, Platane, Hainbuche) und Ziersträucher. Den vollständigen Katalog und die Kategorien finden Sie unten.",
          "Die besten Zeiträume für die Lieferung von Ballenware sind Herbst und Frühjahr. Containerpflanzen können fast das ganze Jahr geliefert werden, außer bei starkem Frost und Hitzewellen."
        ] }
      ],
      faq: [
        { q: "In welche Länder liefern Sie?", a: "Wir liefern Zierpflanzen im Großhandel in die Länder der Europäischen Union sowie in weitere europäische Länder, abhängig von den Pflanzengesundheits- und Zollvorschriften des Bestimmungslandes. Nennen Sie uns den Lieferort, und wir senden Ihnen ein Angebot inklusive Transport." },
        { q: "Gibt es eine Mindestmenge für den Export?", a: "Wir verkaufen ausschließlich im Großhandel. Für Lieferungen ins Ausland ist eine komplette Lkw-Ladung oder ein kombinierter Auftrag aus mehreren Arten am effizientesten; wir sagen Ihnen, welche Menge sich für Ihren Bestimmungsort lohnt." },
        { q: "Werden die Pflanzen mit Pflanzenpass geliefert?", a: "Ja. Pflanzen, die innerhalb der Europäischen Union geliefert werden, erhalten den EU-Pflanzenpass; für Ziele außerhalb der EU informieren wir Sie über zusätzlich erforderliche Dokumente." },
        { q: "In welcher Sprache kann ich kommunizieren und das Angebot erhalten?", a: "Sie können mit uns auf Deutsch, Englisch oder Rumänisch kommunizieren und Ihr Angebot in diesen Sprachen erhalten." }
      ]
    }
  }
};

export const homeContent = {
  ro: {
    introTitle: 'Furnizor angro de plante ornamentale pentru toată Europa',
    intro: [
      'PlantDGD este furnizor de plante ornamentale en gros cu sediul în Timișoara, România, și livrează în toată Europa. Lucrăm cu clienți business: firme de peisagistică, centre de grădinărit, primării, dezvoltatori imobiliari și antreprenori de spații verzi.',
      'În catalogul nostru găsiți conifere, plante pentru gard viu, arbori și arbuști ornamentali și plante perene, disponibile în cantități mari și la prețuri angro. Livrăm în România și în toată Europa, cu transport adaptat plantelor vii.'
    ],
    categoriesTitle: 'Categorii de plante en gros',
    faq: [
      { q: 'Ce cantitate minimă pot comanda?', a: 'PlantDGD vinde en gros, iar cantitățile minime variază în funcție de specie și dimensiune. Contactați-ne cu lista de plante dorită pentru o ofertă exactă.' },
      { q: 'Livrați și în alte țări din Europa?', a: 'Da, livrăm plante ornamentale en gros atât în România, cât și în alte țări din Europa, cu vehicule adaptate care asigură transportul plantelor în condiții optime.' },
      { q: 'Ce tipuri de plante oferiți en gros?', a: 'Oferim conifere (tuia, pin, molid, tisă, ienupăr), plante pentru gard viu (tuia Smaragd, laurocerasus, Photinia, chiparos Leyland), arbori și arbuști ornamentali și plante perene.' },
      { q: 'Cum pot solicita o ofertă de preț?', a: 'Trimiteți-ne lista de plante, cantitățile și locația de livrare prin formularul de contact, telefonic la +40 729 048 545 sau pe WhatsApp, iar noi vă răspundem cu o ofertă personalizată.' }
    ]
  },
  en: {
    introTitle: 'Wholesale ornamental plant supplier for all of Europe',
    intro: [
      'PlantDGD is a wholesale supplier of ornamental plants based in Timișoara, Romania, delivering across Europe. We work with business customers: landscaping companies, garden centres, municipalities, property developers and green-space contractors.',
      'Our catalogue includes conifers, hedge plants, ornamental trees and shrubs and perennials, available in large quantities at wholesale prices. We deliver throughout Europe with transport suited to live plants.'
    ],
    categoriesTitle: 'Wholesale plant categories',
    faq: [
      { q: 'What is the minimum order quantity?', a: 'PlantDGD sells wholesale and minimum quantities depend on species and size. Send us your plant list for an exact quote.' },
      { q: 'Do you deliver to other European countries?', a: 'Yes, we deliver wholesale ornamental plants to Romania and other European countries with vehicles suited to live plants.' },
      { q: 'Which plants do you offer wholesale?', a: 'Conifers (thuja, pine, spruce, yew, juniper), hedge plants (Thuja Smaragd, cherry laurel, Photinia, Leyland cypress), ornamental trees and shrubs, and perennials.' },
      { q: 'How can I request a quote?', a: 'Send us your plant list, quantities and delivery location via the contact form, by phone at +40 729 048 545 or on WhatsApp, and we will reply with a tailored quote.' }
    ]
  },
  de: {
    introTitle: 'Zierpflanzen-Großhandel für ganz Europa',
    intro: [
      'PlantDGD ist ein Großhändler für Zierpflanzen mit Sitz in Timișoara (Rumänien) und liefert in ganz Europa. Wir arbeiten mit Geschäftskunden: Landschaftsgärtnern, Gartencentern, Gemeinden, Bauträgern und Grünflächenunternehmen.',
      'Unser Katalog umfasst Koniferen, Heckenpflanzen, Zierbäume und -sträucher sowie Stauden in großen Mengen zu Großhandelspreisen. Wir liefern in ganz Europa.'
    ],
    categoriesTitle: 'Pflanzenkategorien im Großhandel',
    faq: [
      { q: 'Gibt es eine Mindestbestellmenge?', a: 'PlantDGD verkauft im Großhandel; Mindestmengen hängen von Art und Größe ab. Senden Sie uns Ihre Pflanzenliste für ein genaues Angebot.' },
      { q: 'Liefern Sie auch in andere europäische Länder?', a: 'Ja, wir liefern Zierpflanzen im Großhandel in ganz Europa mit pflanzengerechten Fahrzeugen.' },
      { q: 'Welche Pflanzen bieten Sie an?', a: 'Koniferen (Thuja, Kiefer, Fichte, Eibe, Wacholder), Heckenpflanzen (Thuja Smaragd, Kirschlorbeer, Photinia, Leylandzypresse), Zierbäume, Ziersträucher und Stauden.' },
      { q: 'Wie fordere ich ein Angebot an?', a: 'Senden Sie uns Pflanzenliste, Mengen und Lieferort über das Kontaktformular, telefonisch unter +40 729 048 545 oder per WhatsApp.' }
    ]
  }
};

// Meta podaci za stranicu proizvoda (isti u React-u i u prerender skripti)
const productSuffix = {
  ro: { title: 'En Gros', desc: 'Vânzare en gros, livrare în toată Europa.' },
  en: { title: 'Wholesale', desc: 'Wholesale supply, delivery across Europe.' },
  de: { title: 'Großhandel', desc: 'Großhandel, Lieferung in ganz Europa.' }
};

export const productMeta = (name, description, lang) => {
  const s = pickLang(productSuffix, lang);
  const desc = `${description.replace(/­/g, '')} ${s.desc}`;
  return {
    title: `${name} ${s.title} | PlantDGD`,
    description: desc.length > 160 ? desc.slice(0, 157).replace(/\s+\S*$/, '') + '…' : desc
  };
};

// JSON-LD helperi; putanje su vec lokalizovane (npr. '/en/products/5')
export const breadcrumbJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: SITE_URL + item.path
  }))
});

export const faqJsonLd = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
});

// Article schema za vodiče (/ghiduri/<slug>)
export const articleJsonLd = (guide, url, lang = 'ro') => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.h1,
  description: guide.description,
  image: SITE_URL + encodeURI(guide.image),
  datePublished: guide.date,
  dateModified: guide.updated || guide.date,
  inLanguage: lang,
  author: { '@type': 'Organization', name: 'PlantDGD', url: SITE_URL + '/' },
  publisher: {
    '@type': 'Organization',
    name: 'PlantDGD',
    logo: { '@type': 'ImageObject', url: SITE_URL + '/images/plantDGD2.png' }
  },
  mainEntityOfPage: url
});

export const itemListJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: SITE_URL + item.path
  }))
});
