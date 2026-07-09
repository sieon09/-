/* =====================================================
   ChemLab - Complete Element Data (118 Elements)
   ===================================================== */

const ELEMENTS = [
  // Period 1
  { z:1,  sym:'H',  name:'수소',     nameEn:'Hydrogen',    mass:1.008,   cat:'nonmetal',          period:1, group:1,  econfig:'1s¹',            eneg:2.20, density:0.00009, mp:-259.14, bp:-252.87, discovered:1766, block:'s' },
  { z:2,  sym:'He', name:'헬륨',     nameEn:'Helium',      mass:4.003,   cat:'noble-gas',         period:1, group:18, econfig:'1s²',            eneg:null, density:0.00018, mp:-272.2,  bp:-268.93, discovered:1868, block:'s' },

  // Period 2
  { z:3,  sym:'Li', name:'리튬',     nameEn:'Lithium',     mass:6.941,   cat:'alkali-metal',      period:2, group:1,  econfig:'[He] 2s¹',       eneg:0.98, density:0.534,   mp:180.54,  bp:1347,    discovered:1817, block:'s' },
  { z:4,  sym:'Be', name:'베릴륨',   nameEn:'Beryllium',   mass:9.012,   cat:'alkaline-earth',    period:2, group:2,  econfig:'[He] 2s²',       eneg:1.57, density:1.85,    mp:1287,    bp:2471,    discovered:1798, block:'s' },
  { z:5,  sym:'B',  name:'붕소',     nameEn:'Boron',       mass:10.811,  cat:'metalloid',         period:2, group:13, econfig:'[He] 2s² 2p¹',   eneg:2.04, density:2.34,    mp:2076,    bp:3927,    discovered:1808, block:'p' },
  { z:6,  sym:'C',  name:'탄소',     nameEn:'Carbon',      mass:12.011,  cat:'nonmetal',          period:2, group:14, econfig:'[He] 2s² 2p²',   eneg:2.55, density:2.267,   mp:3550,    bp:4027,    discovered:-3750,block:'p' },
  { z:7,  sym:'N',  name:'질소',     nameEn:'Nitrogen',    mass:14.007,  cat:'nonmetal',          period:2, group:15, econfig:'[He] 2s² 2p³',   eneg:3.04, density:0.00125, mp:-210.00, bp:-195.79, discovered:1772, block:'p' },
  { z:8,  sym:'O',  name:'산소',     nameEn:'Oxygen',      mass:15.999,  cat:'nonmetal',          period:2, group:16, econfig:'[He] 2s² 2p⁴',   eneg:3.44, density:0.00143, mp:-218.79, bp:-182.95, discovered:1774, block:'p' },
  { z:9,  sym:'F',  name:'플루오린', nameEn:'Fluorine',    mass:18.998,  cat:'halogen',           period:2, group:17, econfig:'[He] 2s² 2p⁵',   eneg:3.98, density:0.0017,  mp:-219.62, bp:-188.12, discovered:1886, block:'p' },
  { z:10, sym:'Ne', name:'네온',     nameEn:'Neon',        mass:20.180,  cat:'noble-gas',         period:2, group:18, econfig:'[He] 2s² 2p⁶',   eneg:null, density:0.0009,  mp:-248.59, bp:-246.08, discovered:1898, block:'p' },

  // Period 3
  { z:11, sym:'Na', name:'나트륨',   nameEn:'Sodium',      mass:22.990,  cat:'alkali-metal',      period:3, group:1,  econfig:'[Ne] 3s¹',       eneg:0.93, density:0.971,   mp:97.72,   bp:883,     discovered:1807, block:'s' },
  { z:12, sym:'Mg', name:'마그네슘', nameEn:'Magnesium',   mass:24.305,  cat:'alkaline-earth',    period:3, group:2,  econfig:'[Ne] 3s²',       eneg:1.31, density:1.738,   mp:650,     bp:1091,    discovered:1808, block:'s' },
  { z:13, sym:'Al', name:'알루미늄', nameEn:'Aluminium',   mass:26.982,  cat:'post-transition',   period:3, group:13, econfig:'[Ne] 3s² 3p¹',   eneg:1.61, density:2.698,   mp:660.32,  bp:2519,    discovered:1825, block:'p' },
  { z:14, sym:'Si', name:'규소',     nameEn:'Silicon',     mass:28.086,  cat:'metalloid',         period:3, group:14, econfig:'[Ne] 3s² 3p²',   eneg:1.90, density:2.3296,  mp:1414,    bp:3265,    discovered:1824, block:'p' },
  { z:15, sym:'P',  name:'인',       nameEn:'Phosphorus',  mass:30.974,  cat:'nonmetal',          period:3, group:15, econfig:'[Ne] 3s² 3p³',   eneg:2.19, density:1.82,    mp:44.15,   bp:280.5,   discovered:1669, block:'p' },
  { z:16, sym:'S',  name:'황',       nameEn:'Sulfur',      mass:32.065,  cat:'nonmetal',          period:3, group:16, econfig:'[Ne] 3s² 3p⁴',   eneg:2.58, density:2.067,   mp:115.21,  bp:444.6,   discovered:-500, block:'p' },
  { z:17, sym:'Cl', name:'염소',     nameEn:'Chlorine',    mass:35.453,  cat:'halogen',           period:3, group:17, econfig:'[Ne] 3s² 3p⁵',   eneg:3.16, density:0.00321, mp:-101.5,  bp:-34.04,  discovered:1774, block:'p' },
  { z:18, sym:'Ar', name:'아르곤',   nameEn:'Argon',       mass:39.948,  cat:'noble-gas',         period:3, group:18, econfig:'[Ne] 3s² 3p⁶',   eneg:null, density:0.00178, mp:-189.35, bp:-185.85, discovered:1894, block:'p' },

  // Period 4
  { z:19, sym:'K',  name:'칼륨',     nameEn:'Potassium',   mass:39.098,  cat:'alkali-metal',      period:4, group:1,  econfig:'[Ar] 4s¹',       eneg:0.82, density:0.862,   mp:63.38,   bp:759,     discovered:1807, block:'s' },
  { z:20, sym:'Ca', name:'칼슘',     nameEn:'Calcium',     mass:40.078,  cat:'alkaline-earth',    period:4, group:2,  econfig:'[Ar] 4s²',       eneg:1.00, density:1.55,    mp:842,     bp:1484,    discovered:1808, block:'s' },
  { z:21, sym:'Sc', name:'스칸듐',   nameEn:'Scandium',    mass:44.956,  cat:'transition-metal',  period:4, group:3,  econfig:'[Ar] 3d¹ 4s²',   eneg:1.36, density:2.989,   mp:1541,    bp:2836,    discovered:1879, block:'d' },
  { z:22, sym:'Ti', name:'타이타늄', nameEn:'Titanium',    mass:47.867,  cat:'transition-metal',  period:4, group:4,  econfig:'[Ar] 3d² 4s²',   eneg:1.54, density:4.54,    mp:1668,    bp:3287,    discovered:1791, block:'d' },
  { z:23, sym:'V',  name:'바나듐',   nameEn:'Vanadium',    mass:50.942,  cat:'transition-metal',  period:4, group:5,  econfig:'[Ar] 3d³ 4s²',   eneg:1.63, density:6.11,    mp:1910,    bp:3407,    discovered:1801, block:'d' },
  { z:24, sym:'Cr', name:'크로뮴',   nameEn:'Chromium',    mass:51.996,  cat:'transition-metal',  period:4, group:6,  econfig:'[Ar] 3d⁵ 4s¹',   eneg:1.66, density:7.15,    mp:1907,    bp:2671,    discovered:1797, block:'d' },
  { z:25, sym:'Mn', name:'망가니즈', nameEn:'Manganese',   mass:54.938,  cat:'transition-metal',  period:4, group:7,  econfig:'[Ar] 3d⁵ 4s²',   eneg:1.55, density:7.44,    mp:1246,    bp:2061,    discovered:1774, block:'d' },
  { z:26, sym:'Fe', name:'철',       nameEn:'Iron',        mass:55.845,  cat:'transition-metal',  period:4, group:8,  econfig:'[Ar] 3d⁶ 4s²',   eneg:1.83, density:7.874,   mp:1538,    bp:2862,    discovered:-5000,block:'d' },
  { z:27, sym:'Co', name:'코발트',   nameEn:'Cobalt',      mass:58.933,  cat:'transition-metal',  period:4, group:9,  econfig:'[Ar] 3d⁷ 4s²',   eneg:1.88, density:8.86,    mp:1495,    bp:2927,    discovered:1735, block:'d' },
  { z:28, sym:'Ni', name:'니켈',     nameEn:'Nickel',      mass:58.693,  cat:'transition-metal',  period:4, group:10, econfig:'[Ar] 3d⁸ 4s²',   eneg:1.91, density:8.912,   mp:1455,    bp:2913,    discovered:1751, block:'d' },
  { z:29, sym:'Cu', name:'구리',     nameEn:'Copper',      mass:63.546,  cat:'transition-metal',  period:4, group:11, econfig:'[Ar] 3d¹⁰ 4s¹',  eneg:1.90, density:8.96,    mp:1084.62, bp:2562,    discovered:-9000,block:'d' },
  { z:30, sym:'Zn', name:'아연',     nameEn:'Zinc',        mass:65.38,   cat:'transition-metal',  period:4, group:12, econfig:'[Ar] 3d¹⁰ 4s²',  eneg:1.65, density:7.134,   mp:419.53,  bp:907,     discovered:1746, block:'d' },
  { z:31, sym:'Ga', name:'갈륨',     nameEn:'Gallium',     mass:69.723,  cat:'post-transition',   period:4, group:13, econfig:'[Ar] 3d¹⁰ 4s² 4p¹', eneg:1.81, density:5.907, mp:29.76,   bp:2204,    discovered:1875, block:'p' },
  { z:32, sym:'Ge', name:'저마늄',   nameEn:'Germanium',   mass:72.64,   cat:'metalloid',         period:4, group:14, econfig:'[Ar] 3d¹⁰ 4s² 4p²', eneg:2.01, density:5.323, mp:938.25,  bp:2833,    discovered:1886, block:'p' },
  { z:33, sym:'As', name:'비소',     nameEn:'Arsenic',     mass:74.922,  cat:'metalloid',         period:4, group:15, econfig:'[Ar] 3d¹⁰ 4s² 4p³', eneg:2.18, density:5.776, mp:817,     bp:614,     discovered:1250, block:'p' },
  { z:34, sym:'Se', name:'셀레늄',   nameEn:'Selenium',    mass:78.96,   cat:'nonmetal',          period:4, group:16, econfig:'[Ar] 3d¹⁰ 4s² 4p⁴', eneg:2.55, density:4.809, mp:221,     bp:685,     discovered:1817, block:'p' },
  { z:35, sym:'Br', name:'브로민',   nameEn:'Bromine',     mass:79.904,  cat:'halogen',           period:4, group:17, econfig:'[Ar] 3d¹⁰ 4s² 4p⁵', eneg:2.96, density:3.122, mp:-7.2,    bp:59,      discovered:1826, block:'p' },
  { z:36, sym:'Kr', name:'크립톤',   nameEn:'Krypton',     mass:83.798,  cat:'noble-gas',         period:4, group:18, econfig:'[Ar] 3d¹⁰ 4s² 4p⁶', eneg:3.00, density:0.00375,mp:-157.36, bp:-153.22, discovered:1898, block:'p' },

  // Period 5
  { z:37, sym:'Rb', name:'루비듐',   nameEn:'Rubidium',    mass:85.468,  cat:'alkali-metal',      period:5, group:1,  econfig:'[Kr] 5s¹',       eneg:0.82, density:1.532,   mp:39.31,   bp:688,     discovered:1861, block:'s' },
  { z:38, sym:'Sr', name:'스트론튬', nameEn:'Strontium',   mass:87.62,   cat:'alkaline-earth',    period:5, group:2,  econfig:'[Kr] 5s²',       eneg:0.95, density:2.64,    mp:769,     bp:1384,    discovered:1790, block:'s' },
  { z:39, sym:'Y',  name:'이트륨',   nameEn:'Yttrium',     mass:88.906,  cat:'transition-metal',  period:5, group:3,  econfig:'[Kr] 4d¹ 5s²',   eneg:1.22, density:4.469,   mp:1526,    bp:3345,    discovered:1794, block:'d' },
  { z:40, sym:'Zr', name:'지르코늄', nameEn:'Zirconium',   mass:91.224,  cat:'transition-metal',  period:5, group:4,  econfig:'[Kr] 4d² 5s²',   eneg:1.33, density:6.506,   mp:1855,    bp:4409,    discovered:1789, block:'d' },
  { z:41, sym:'Nb', name:'나이오븀', nameEn:'Niobium',     mass:92.906,  cat:'transition-metal',  period:5, group:5,  econfig:'[Kr] 4d⁴ 5s¹',   eneg:1.60, density:8.57,    mp:2477,    bp:4744,    discovered:1801, block:'d' },
  { z:42, sym:'Mo', name:'몰리브덴', nameEn:'Molybdenum',  mass:95.96,   cat:'transition-metal',  period:5, group:6,  econfig:'[Kr] 4d⁵ 5s¹',   eneg:2.16, density:10.22,   mp:2623,    bp:4639,    discovered:1781, block:'d' },
  { z:43, sym:'Tc', name:'테크네튬', nameEn:'Technetium',  mass:98,      cat:'transition-metal',  period:5, group:7,  econfig:'[Kr] 4d⁵ 5s²',   eneg:1.90, density:11.5,    mp:2157,    bp:4265,    discovered:1937, block:'d' },
  { z:44, sym:'Ru', name:'루테늄',   nameEn:'Ruthenium',   mass:101.07,  cat:'transition-metal',  period:5, group:8,  econfig:'[Kr] 4d⁷ 5s¹',   eneg:2.20, density:12.37,   mp:2334,    bp:4150,    discovered:1844, block:'d' },
  { z:45, sym:'Rh', name:'로듐',     nameEn:'Rhodium',     mass:102.906, cat:'transition-metal',  period:5, group:9,  econfig:'[Kr] 4d⁸ 5s¹',   eneg:2.28, density:12.41,   mp:1964,    bp:3695,    discovered:1803, block:'d' },
  { z:46, sym:'Pd', name:'팔라듐',   nameEn:'Palladium',   mass:106.42,  cat:'transition-metal',  period:5, group:10, econfig:'[Kr] 4d¹⁰',      eneg:2.20, density:12.02,   mp:1554.9,  bp:2963,    discovered:1803, block:'d' },
  { z:47, sym:'Ag', name:'은',       nameEn:'Silver',      mass:107.868, cat:'transition-metal',  period:5, group:11, econfig:'[Kr] 4d¹⁰ 5s¹',  eneg:1.93, density:10.501,  mp:961.78,  bp:2162,    discovered:-5000,block:'d' },
  { z:48, sym:'Cd', name:'카드뮴',   nameEn:'Cadmium',     mass:112.411, cat:'transition-metal',  period:5, group:12, econfig:'[Kr] 4d¹⁰ 5s²',  eneg:1.69, density:8.65,    mp:321.07,  bp:767,     discovered:1817, block:'d' },
  { z:49, sym:'In', name:'인듐',     nameEn:'Indium',      mass:114.818, cat:'post-transition',   period:5, group:13, econfig:'[Kr] 4d¹⁰ 5s² 5p¹', eneg:1.78, density:7.31, mp:156.6,   bp:2072,    discovered:1863, block:'p' },
  { z:50, sym:'Sn', name:'주석',     nameEn:'Tin',         mass:118.710, cat:'post-transition',   period:5, group:14, econfig:'[Kr] 4d¹⁰ 5s² 5p²', eneg:1.96, density:7.287, mp:231.93,  bp:2602,    discovered:-3000,block:'p' },
  { z:51, sym:'Sb', name:'안티모니', nameEn:'Antimony',    mass:121.760, cat:'metalloid',         period:5, group:15, econfig:'[Kr] 4d¹⁰ 5s² 5p³', eneg:2.05, density:6.685, mp:630.63,  bp:1587,    discovered:-3000,block:'p' },
  { z:52, sym:'Te', name:'텔루륨',   nameEn:'Tellurium',   mass:127.60,  cat:'metalloid',         period:5, group:16, econfig:'[Kr] 4d¹⁰ 5s² 5p⁴', eneg:2.10, density:6.232, mp:449.51,  bp:988,     discovered:1783, block:'p' },
  { z:53, sym:'I',  name:'아이오딘', nameEn:'Iodine',      mass:126.904, cat:'halogen',           period:5, group:17, econfig:'[Kr] 4d¹⁰ 5s² 5p⁵', eneg:2.66, density:4.93,  mp:113.7,   bp:184.3,   discovered:1811, block:'p' },
  { z:54, sym:'Xe', name:'제논',     nameEn:'Xenon',       mass:131.293, cat:'noble-gas',         period:5, group:18, econfig:'[Kr] 4d¹⁰ 5s² 5p⁶', eneg:2.60, density:0.00589,mp:-111.8,  bp:-108.1,  discovered:1898, block:'p' },

  // Period 6
  { z:55, sym:'Cs', name:'세슘',     nameEn:'Caesium',     mass:132.905, cat:'alkali-metal',      period:6, group:1,  econfig:'[Xe] 6s¹',       eneg:0.79, density:1.873,   mp:28.44,   bp:671,     discovered:1860, block:'s' },
  { z:56, sym:'Ba', name:'바륨',     nameEn:'Barium',      mass:137.327, cat:'alkaline-earth',    period:6, group:2,  econfig:'[Xe] 6s²',       eneg:0.89, density:3.594,   mp:727,     bp:1897,    discovered:1808, block:'s' },

  // Lanthanides
  { z:57, sym:'La', name:'란타넘',   nameEn:'Lanthanum',   mass:138.905, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 5d¹ 6s²',   eneg:1.10, density:6.145,   mp:920,     bp:3464,    discovered:1839, block:'f' },
  { z:58, sym:'Ce', name:'세륨',     nameEn:'Cerium',      mass:140.116, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹ 5d¹ 6s²',eneg:1.12, density:6.77,   mp:795,     bp:3443,    discovered:1803, block:'f' },
  { z:59, sym:'Pr', name:'프라세오디뮴', nameEn:'Praseodymium', mass:140.908, cat:'lanthanide',   period:6, group:3,  econfig:'[Xe] 4f³ 6s²',   eneg:1.13, density:6.773,   mp:935,     bp:3520,    discovered:1885, block:'f' },
  { z:60, sym:'Nd', name:'네오디뮴', nameEn:'Neodymium',   mass:144.242, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁴ 6s²',   eneg:1.14, density:7.007,   mp:1024,    bp:3074,    discovered:1885, block:'f' },
  { z:61, sym:'Pm', name:'프로메튬', nameEn:'Promethium',  mass:145,     cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁵ 6s²',   eneg:1.13, density:7.26,    mp:1042,    bp:3000,    discovered:1945, block:'f' },
  { z:62, sym:'Sm', name:'사마륨',   nameEn:'Samarium',    mass:150.36,  cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁶ 6s²',   eneg:1.17, density:7.52,    mp:1072,    bp:1794,    discovered:1879, block:'f' },
  { z:63, sym:'Eu', name:'유로퓸',   nameEn:'Europium',    mass:151.964, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁷ 6s²',   eneg:1.20, density:5.243,   mp:826,     bp:1529,    discovered:1901, block:'f' },
  { z:64, sym:'Gd', name:'가돌리늄', nameEn:'Gadolinium',  mass:157.25,  cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁷ 5d¹ 6s²',eneg:1.20, density:7.895,  mp:1312,    bp:3273,    discovered:1880, block:'f' },
  { z:65, sym:'Tb', name:'터븀',     nameEn:'Terbium',     mass:158.925, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f⁹ 6s²',   eneg:1.10, density:8.229,   mp:1356,    bp:3230,    discovered:1843, block:'f' },
  { z:66, sym:'Dy', name:'디스프로슘', nameEn:'Dysprosium', mass:162.500, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹⁰ 6s²',  eneg:1.22, density:8.55,    mp:1407,    bp:2567,    discovered:1886, block:'f' },
  { z:67, sym:'Ho', name:'홀뮴',     nameEn:'Holmium',     mass:164.930, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹¹ 6s²',  eneg:1.23, density:8.795,   mp:1461,    bp:2720,    discovered:1878, block:'f' },
  { z:68, sym:'Er', name:'어븀',     nameEn:'Erbium',      mass:167.259, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹² 6s²',  eneg:1.24, density:9.066,   mp:1529,    bp:2868,    discovered:1842, block:'f' },
  { z:69, sym:'Tm', name:'툴륨',     nameEn:'Thulium',     mass:168.934, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹³ 6s²',  eneg:1.25, density:9.321,   mp:1545,    bp:1950,    discovered:1879, block:'f' },
  { z:70, sym:'Yb', name:'이터븀',   nameEn:'Ytterbium',   mass:173.054, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹⁴ 6s²',  eneg:1.10, density:6.965,   mp:824,     bp:1196,    discovered:1878, block:'f' },
  { z:71, sym:'Lu', name:'루테튬',   nameEn:'Lutetium',    mass:174.967, cat:'lanthanide',        period:6, group:3,  econfig:'[Xe] 4f¹⁴ 5d¹ 6s²',eneg:1.27, density:9.84,  mp:1652,    bp:3402,    discovered:1907, block:'d' },

  // Period 6 continued
  { z:72, sym:'Hf', name:'하프늄',   nameEn:'Hafnium',     mass:178.49,  cat:'transition-metal',  period:6, group:4,  econfig:'[Xe] 4f¹⁴ 5d² 6s²',eneg:1.30, density:13.31, mp:2233,    bp:4603,    discovered:1923, block:'d' },
  { z:73, sym:'Ta', name:'탄탈럼',   nameEn:'Tantalum',    mass:180.948, cat:'transition-metal',  period:6, group:5,  econfig:'[Xe] 4f¹⁴ 5d³ 6s²',eneg:1.50, density:16.654,mp:3017,    bp:5458,    discovered:1802, block:'d' },
  { z:74, sym:'W',  name:'텅스텐',   nameEn:'Tungsten',    mass:183.84,  cat:'transition-metal',  period:6, group:6,  econfig:'[Xe] 4f¹⁴ 5d⁴ 6s²',eneg:2.36, density:19.25, mp:3422,    bp:5555,    discovered:1783, block:'d' },
  { z:75, sym:'Re', name:'레늄',     nameEn:'Rhenium',     mass:186.207, cat:'transition-metal',  period:6, group:7,  econfig:'[Xe] 4f¹⁴ 5d⁵ 6s²',eneg:1.90, density:21.02, mp:3186,    bp:5596,    discovered:1925, block:'d' },
  { z:76, sym:'Os', name:'오스뮴',   nameEn:'Osmium',      mass:190.23,  cat:'transition-metal',  period:6, group:8,  econfig:'[Xe] 4f¹⁴ 5d⁶ 6s²',eneg:2.20, density:22.59, mp:3033,    bp:5012,    discovered:1803, block:'d' },
  { z:77, sym:'Ir', name:'이리듐',   nameEn:'Iridium',     mass:192.217, cat:'transition-metal',  period:6, group:9,  econfig:'[Xe] 4f¹⁴ 5d⁷ 6s²',eneg:2.20, density:22.56, mp:2466,    bp:4428,    discovered:1803, block:'d' },
  { z:78, sym:'Pt', name:'백금',     nameEn:'Platinum',    mass:195.084, cat:'transition-metal',  period:6, group:10, econfig:'[Xe] 4f¹⁴ 5d⁹ 6s¹',eneg:2.28, density:21.46, mp:1768.3,  bp:3825,    discovered:1735, block:'d' },
  { z:79, sym:'Au', name:'금',       nameEn:'Gold',        mass:196.967, cat:'transition-metal',  period:6, group:11, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s¹',eneg:2.54,density:19.282,mp:1064.18, bp:2856,    discovered:-6000,block:'d' },
  { z:80, sym:'Hg', name:'수은',     nameEn:'Mercury',     mass:200.592, cat:'transition-metal',  period:6, group:12, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s²',eneg:2.00,density:13.5336,mp:-38.83, bp:356.73,  discovered:-1500,block:'d' },
  { z:81, sym:'Tl', name:'탈륨',     nameEn:'Thallium',    mass:204.383, cat:'post-transition',   period:6, group:13, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹',eneg:1.62,density:11.85,mp:304,   bp:1473,    discovered:1861, block:'p' },
  { z:82, sym:'Pb', name:'납',       nameEn:'Lead',        mass:207.2,   cat:'post-transition',   period:6, group:14, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²',eneg:1.87,density:11.342,mp:327.46,bp:1749,    discovered:-7000,block:'p' },
  { z:83, sym:'Bi', name:'비스무트', nameEn:'Bismuth',     mass:208.980, cat:'post-transition',   period:6, group:15, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³',eneg:2.02,density:9.807,mp:271.4, bp:1564,    discovered:1753, block:'p' },
  { z:84, sym:'Po', name:'폴로늄',   nameEn:'Polonium',    mass:209,     cat:'post-transition',   period:6, group:16, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴',eneg:2.00,density:9.32, mp:254,   bp:962,     discovered:1898, block:'p' },
  { z:85, sym:'At', name:'아스타틴', nameEn:'Astatine',    mass:210,     cat:'halogen',           period:6, group:17, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵',eneg:2.20,density:7,    mp:302,   bp:337,     discovered:1940, block:'p' },
  { z:86, sym:'Rn', name:'라돈',     nameEn:'Radon',       mass:222,     cat:'noble-gas',         period:6, group:18, econfig:'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶',eneg:null,density:0.00973,mp:-71,  bp:-61.7,   discovered:1900, block:'p' },

  // Period 7
  { z:87, sym:'Fr', name:'프랑슘',   nameEn:'Francium',    mass:223,     cat:'alkali-metal',      period:7, group:1,  econfig:'[Rn] 7s¹',       eneg:0.70, density:1.87,    mp:27,      bp:677,     discovered:1939, block:'s' },
  { z:88, sym:'Ra', name:'라듐',     nameEn:'Radium',      mass:226,     cat:'alkaline-earth',    period:7, group:2,  econfig:'[Rn] 7s²',       eneg:0.90, density:5.5,     mp:700,     bp:1737,    discovered:1898, block:'s' },

  // Actinides
  { z:89, sym:'Ac', name:'악티늄',   nameEn:'Actinium',    mass:227,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 6d¹ 7s²',   eneg:1.10, density:10.07,   mp:1050,    bp:3200,    discovered:1899, block:'f' },
  { z:90, sym:'Th', name:'토륨',     nameEn:'Thorium',     mass:232.038, cat:'actinide',          period:7, group:3,  econfig:'[Rn] 6d² 7s²',   eneg:1.30, density:11.72,   mp:1750,    bp:4788,    discovered:1829, block:'f' },
  { z:91, sym:'Pa', name:'프로탁티늄',nameEn:'Protactinium',mass:231.036, cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f² 6d¹ 7s²',eneg:1.50, density:15.37,  mp:1572,    bp:4000,    discovered:1913, block:'f' },
  { z:92, sym:'U',  name:'우라늄',   nameEn:'Uranium',     mass:238.029, cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f³ 6d¹ 7s²',eneg:1.38, density:18.95,  mp:1135,    bp:4131,    discovered:1789, block:'f' },
  { z:93, sym:'Np', name:'넵투늄',   nameEn:'Neptunium',   mass:237,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f⁴ 6d¹ 7s²',eneg:1.36, density:20.45,  mp:644,     bp:3902,    discovered:1940, block:'f' },
  { z:94, sym:'Pu', name:'플루토늄', nameEn:'Plutonium',   mass:244,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f⁶ 7s²',   eneg:1.28, density:19.84,   mp:640,     bp:3228,    discovered:1940, block:'f' },
  { z:95, sym:'Am', name:'아메리슘', nameEn:'Americium',   mass:243,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f⁷ 7s²',   eneg:1.13, density:13.69,   mp:1176,    bp:2011,    discovered:1944, block:'f' },
  { z:96, sym:'Cm', name:'퀴륨',     nameEn:'Curium',      mass:247,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f⁷ 6d¹ 7s²',eneg:1.28, density:13.51,  mp:1340,    bp:3110,    discovered:1944, block:'f' },
  { z:97, sym:'Bk', name:'버클륨',   nameEn:'Berkelium',   mass:247,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f⁹ 7s²',   eneg:1.30, density:14.79,   mp:986,     bp:2627,    discovered:1949, block:'f' },
  { z:98, sym:'Cf', name:'캘리포늄', nameEn:'Californium', mass:251,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹⁰ 7s²',  eneg:1.30, density:15.1,    mp:900,     bp:1472,    discovered:1950, block:'f' },
  { z:99, sym:'Es', name:'아인슈타이늄',nameEn:'Einsteinium',mass:252,   cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹¹ 7s²',  eneg:1.30, density:8.84,    mp:860,     bp:996,     discovered:1952, block:'f' },
  { z:100,sym:'Fm', name:'페르뮴',   nameEn:'Fermium',     mass:257,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹² 7s²',  eneg:1.30, density:null,    mp:1527,    bp:null,    discovered:1952, block:'f' },
  { z:101,sym:'Md', name:'멘델레븀', nameEn:'Mendelevium', mass:258,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹³ 7s²',  eneg:1.30, density:null,    mp:827,     bp:null,    discovered:1955, block:'f' },
  { z:102,sym:'No', name:'노벨륨',   nameEn:'Nobelium',    mass:259,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹⁴ 7s²',  eneg:1.30, density:null,    mp:827,     bp:null,    discovered:1966, block:'f' },
  { z:103,sym:'Lr', name:'로렌슘',   nameEn:'Lawrencium',  mass:262,     cat:'actinide',          period:7, group:3,  econfig:'[Rn] 5f¹⁴ 7s² 7p¹',eneg:1.30, density:null,  mp:1627,    bp:null,    discovered:1961, block:'d' },

  // Period 7 continued
  { z:104,sym:'Rf', name:'러더포듐', nameEn:'Rutherfordium',mass:267,    cat:'transition-metal',  period:7, group:4,  econfig:'[Rn] 5f¹⁴ 6d² 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1964, block:'d' },
  { z:105,sym:'Db', name:'더브늄',   nameEn:'Dubnium',     mass:268,     cat:'transition-metal',  period:7, group:5,  econfig:'[Rn] 5f¹⁴ 6d³ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1967, block:'d' },
  { z:106,sym:'Sg', name:'시보귬',   nameEn:'Seaborgium',  mass:271,     cat:'transition-metal',  period:7, group:6,  econfig:'[Rn] 5f¹⁴ 6d⁴ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1974, block:'d' },
  { z:107,sym:'Bh', name:'보륨',     nameEn:'Bohrium',     mass:274,     cat:'transition-metal',  period:7, group:7,  econfig:'[Rn] 5f¹⁴ 6d⁵ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1981, block:'d' },
  { z:108,sym:'Hs', name:'하슘',     nameEn:'Hassium',     mass:277,     cat:'transition-metal',  period:7, group:8,  econfig:'[Rn] 5f¹⁴ 6d⁶ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1984, block:'d' },
  { z:109,sym:'Mt', name:'마이트너늄',nameEn:'Meitnerium',  mass:278,    cat:'transition-metal',  period:7, group:9,  econfig:'[Rn] 5f¹⁴ 6d⁷ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1982, block:'d' },
  { z:110,sym:'Ds', name:'다름슈타튬',nameEn:'Darmstadtium',mass:281,    cat:'transition-metal',  period:7, group:10, econfig:'[Rn] 5f¹⁴ 6d⁸ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1994, block:'d' },
  { z:111,sym:'Rg', name:'뢴트게늄', nameEn:'Roentgenium', mass:282,     cat:'transition-metal',  period:7, group:11, econfig:'[Rn] 5f¹⁴ 6d⁹ 7s²',eneg:null,density:null,   mp:null,    bp:null,    discovered:1994, block:'d' },
  { z:112,sym:'Cn', name:'코페르니슘',nameEn:'Copernicium', mass:285,    cat:'transition-metal',  period:7, group:12, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s²',eneg:null,density:null,  mp:null,    bp:null,    discovered:1996, block:'d' },
  { z:113,sym:'Nh', name:'니호늄',   nameEn:'Nihonium',    mass:286,     cat:'post-transition',   period:7, group:13, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹',eneg:null,density:null,mp:null,  bp:null,    discovered:2003, block:'p' },
  { z:114,sym:'Fl', name:'플레로븀', nameEn:'Flerovium',   mass:289,     cat:'post-transition',   period:7, group:14, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²',eneg:null,density:null,mp:null,  bp:null,    discovered:1998, block:'p' },
  { z:115,sym:'Mc', name:'모스코븀', nameEn:'Moscovium',   mass:290,     cat:'post-transition',   period:7, group:15, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³',eneg:null,density:null,mp:null,  bp:null,    discovered:2003, block:'p' },
  { z:116,sym:'Lv', name:'리버모륨', nameEn:'Livermorium', mass:293,     cat:'post-transition',   period:7, group:16, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴',eneg:null,density:null,mp:null,  bp:null,    discovered:2000, block:'p' },
  { z:117,sym:'Ts', name:'테네신',   nameEn:'Tennessine',  mass:294,     cat:'halogen',           period:7, group:17, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵',eneg:null,density:null,mp:null,  bp:null,    discovered:2010, block:'p' },
  { z:118,sym:'Og', name:'오가네손', nameEn:'Oganesson',   mass:294,     cat:'noble-gas',         period:7, group:18, econfig:'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶',eneg:null,density:null,mp:null,  bp:null,    discovered:2002, block:'p' },
];

// Category metadata
const CAT_COLORS = {
  'alkali-metal':     { bg:'rgba(255,107,107,0.15)', border:'rgba(255,107,107,0.4)', text:'#ff6b6b', solid:'#ff6b6b' },
  'alkaline-earth':   { bg:'rgba(255,169,77,0.15)',  border:'rgba(255,169,77,0.4)',  text:'#ffa94d', solid:'#ffa94d' },
  'transition-metal': { bg:'rgba(105,219,124,0.15)', border:'rgba(105,219,124,0.4)', text:'#69db7c', solid:'#69db7c' },
  'post-transition':  { bg:'rgba(56,217,169,0.15)',  border:'rgba(56,217,169,0.4)',  text:'#38d9a9', solid:'#38d9a9' },
  'metalloid':        { bg:'rgba(78,205,196,0.15)',  border:'rgba(78,205,196,0.4)',  text:'#4ecdc4', solid:'#4ecdc4' },
  'nonmetal':         { bg:'rgba(116,192,252,0.15)', border:'rgba(116,192,252,0.4)', text:'#74c0fc', solid:'#74c0fc' },
  'halogen':          { bg:'rgba(177,151,252,0.15)', border:'rgba(177,151,252,0.4)', text:'#b197fc', solid:'#b197fc' },
  'noble-gas':        { bg:'rgba(229,153,247,0.15)', border:'rgba(229,153,247,0.4)', text:'#e599f7', solid:'#e599f7' },
  'lanthanide':       { bg:'rgba(247,131,172,0.15)', border:'rgba(247,131,172,0.4)', text:'#f783ac', solid:'#f783ac' },
  'actinide':         { bg:'rgba(194,37,92,0.15)',   border:'rgba(194,37,92,0.4)',   text:'#f06595', solid:'#c2255c' },
};

const CAT_LABELS_KR = {
  'alkali-metal':     '알칼리 금속',
  'alkaline-earth':   '알칼리토 금속',
  'transition-metal': '전이 금속',
  'post-transition':  '전이후 금속',
  'metalloid':        '준금속',
  'nonmetal':         '비금속',
  'halogen':          '할로겐',
  'noble-gas':        '비활성 기체',
  'lanthanide':       '란타넘족',
  'actinide':         '악티늄족',
};
