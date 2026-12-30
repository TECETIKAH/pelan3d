// =====================================================================
//  PELAN SEKOLAH 3D – SMJK CHUNG HWA, KOTA BHARU
//  Bahagian ATAS fail ini ialah DATA SEKOLAH. Cikgu boleh tukar nama
//  bilik, warna dan kedudukan di sini sahaja. Kod di bawah garis
//  "KOD PROGRAM" tidak perlu disentuh.
//
//  Kedudukan diukur dalam PIKSEL pada gambar pelan kedudukan kelas 2027
//  (lebar gambar ±1700 piksel). x = kiri→kanan, y = atas→bawah pelan.
// =====================================================================

// ---------- Tetapan umum ----------
const SEKOLAH = {
  nama: 'SMJK Chung Hwa',
  namaPenuh: 'SEKOLAH MENENGAH JK CHUNG HWA',
  namaCina: '中华国民型华文中学',
};
const SKALA = 0.1;          // 1 piksel pelan = 0.1 unit 3D (lebih kurang 0.1 meter)
const PUSAT = [960, 630];   // titik tengah kawasan sekolah dalam piksel pelan
const TINGGI_ARAS = 3.6;    // tinggi satu aras (unit 3D)
const DALAM_BILIK = 80;     // kedalaman bilik (piksel)
const LEBAR_KORIDOR = 25;   // lebar koridor (piksel)
const DALAM_TANGGA = 28;    // tangga menonjol keluar dari koridor (piksel)
const JENIS_BUMBUNG = 'limas'; // 'limas' (ikut foto) atau 'pelana'

// Warna bangunan sebenar (dari foto sekolah)
const WARNA = {
  dinding: '#f4f1f6',  // dinding putih keunguan
  jalur:   '#b9a7c9',  // jalur / garis ungu muda
  tiang:   '#9a86b8',  // tiang ungu
  bumbung: '#e2572f',  // bumbung oren-merah
  lantai:  '#e6e1ea',
  teks:    '#3d2f5a',
  pagar:   '#8c7aa8',
};

// Warna KATEGORI bilik (jalur kecil di atas nama bilik & lantai bila aras dibuka)
const KATEGORI = {
  t1:          { label: 'Kelas Tingkatan 1', warna: '#e53935' },
  t2:          { label: 'Kelas Tingkatan 2', warna: '#fb8c00' },
  t3:          { label: 'Kelas Tingkatan 3', warna: '#fdd835' },
  t4:          { label: 'Kelas Tingkatan 4', warna: '#43a047' },
  t5:          { label: 'Kelas Tingkatan 5', warna: '#1e88e5' },
  peralihan:   { label: 'Kelas Peralihan',   warna: '#f06292' },
  t6:          { label: 'Kelas Tingkatan 6', warna: '#8e24aa' },
  tandas:      { label: 'Tandas',            warna: '#4dd0e1' },
  stor:        { label: 'Stor',              warna: '#8d6e63' },
  tangga:      { label: 'Tangga',            warna: '#78909c' },
  pentadbiran: { label: 'Pentadbiran',       warna: '#3949ab' },
  makmal:      { label: 'Makmal / STEM',     warna: '#00897b' },
  kantin:      { label: 'Kantin / Koperasi', warna: '#ff7043' },
  dewan:       { label: 'Dewan',             warna: '#6d4c41' },
  khas:        { label: 'Bilik khas',        warna: '#c0ca33' },
  ruang:       { label: 'Ruang terbuka',     warna: '#bdbdbd' },
};

// Nama penuh bagi kod dalam pelan (dari petunjuk pada pelan).
// "(andaian)" = belum disahkan – sila betulkan jika salah.
const NAMA_PENUH = {
  BSJ: 'Bilik St. John', BK: 'Bilik Kebudayaan', F1: 'Bilik Kesihatan', F2: 'Bilik PA',
  BS1: 'Bilik SPBT1 (Men. Atas)', BSI: 'Bilik SPBT 1',
  MK1: 'Makmal Komputer 1', MK2: 'Makmal Komputer 2', BS3: 'Bilik SPBTT3 (BOSS)',
  T1: 'Tandas Pelajar Perempuan', T2: 'Tandas Pelajar Lelaki', T3: 'Tandas Pelajar Perempuan',
  T4: 'Tandas Pelajar Lelaki', T5: 'Tandas Pelajar Perempuan', T6: 'Tandas Guru Lelaki',
  T7: 'Tandas Guru Perempuan', T8: 'Stor', T9: 'Stor', T10: 'Tandas Pelajar Perempuan',
  T11: 'Tandas Pelajar Lelaki',
  A1: 'Bilik Data', A2: 'Bilik Peperiksaan', A3: 'Dewan Tuan Melor (Bilik Mesyuarat Utama)',
  A4: 'Bilik PKHEM & Disiplin', A5: 'Bilik SU Disiplin', A6: 'Bilik Kelab Koir', A7: 'Bilik Galeri Sejarah',
  A8: 'Bilik Pancaragam', A9: 'Bilik Kerja Kursus T6', A10: 'Bilik Elektif', A11: 'Bilik Ping Pong', A12: 'Stor PBB',
  B1: 'Bilik PJPK', B2: 'Bilik Rebana Cina', B3: 'Stor Kadet Polis', B4: 'Stor PKBM',
  B5: 'Stor Sukan', B6: 'Bilik Semkan Buku', B7: 'Bilik PK Ting. 6', B8: 'Bilik PK Kokurikulum',
  B9: 'Bilik PK Pentadbiran', B10: 'Bilik SU Kokurikulum', B11: 'Bilik Guru Kanan',
  MS1: 'Makmal Sains 1', MS2: 'Makmal Sains 2', MS3: 'Makmal Sains 3',
  'BS BR': 'Bilik Persediaan Makmal Biologi dan Fizik', 'BS K': 'Bilik Persediaan Makmal Kimia',
  'BS T1': 'Bilik Persediaan Makmal Sains Tingkatan 1', BS2: 'Bilik Stor',
  'BST2/3': 'Bilik Persediaan Makmal Sains Tingkatan 2 dan 3', // MM: belum diketahui
  APD: 'Bilik APD', 'B.STEM': 'Bilik STEM', P1: 'Kelas Peralihan',
  'STOR': 'Stor Am',
};

// ---------- BLOK BERDERET (bangunan atas & bawah) ----------
// nama, y = garis tengah bilik (piksel), koridor: 1 = koridor di sebelah bawah pelan
// (menghadap Blok A), -1 = di sebelah atas pelan. tanda = warna papan nama blok.
// kumpulan = blok yang bersambung (koridor boleh dilalui dari blok ke blok).
// tangga = [[x0, x1], ...] kedudukan tangga (naik setinggi blok).
// aras: [ Aras 1 (bawah), Aras 2, ... ]; setiap bilik = [nama, x0, x1, jenis(pilihan)]
const BLOK = [
  { nama: 'G', y: 395, koridor: 1, tanda: '#6a1b9a', kumpulan: 'atas',
    tangga: [[345, 380]],
    aras: [
      [['TEMPAT LETAK KERETA', 333, 420, 'ruang'], ['KOPERASI SMCH', 420, 625]],   // Aras 1 (2027: sama)
      [['MS2', 333, 420], ['BST2/3', 420, 540]],                                    // Aras 2
      [['MK2', 333, 380], ['F1', 380, 400], ['F2', 400, 420], ['BILIK PIBG', 420, 540]], // Aras 3
      [['2R', 333, 420], ['2P', 420, 540]],                                         // Aras 4
      [['4K1', 333, 420], ['BILIK ORKESTRA', 420, 540]],                            // Aras 5
    ] },
  { nama: 'F', y: 395, koridor: 1, tanda: '#1565c0', kumpulan: 'atas', papan: 'BLOK F (BANGUNAN SAINS)',
    tangga: [[640, 675], [1045, 1080]],
    aras: [
      [['T3', 625, 665], ['BILIK BACAAN', 665, 882], ['4S1', 882, 980], ['4S2', 980, 1045], ['A12', 1045, 1085], ['4S3', 1085, 1150], ['5S3', 1150, 1230], ['T4', 1230, 1270]],
      [['MS3', 540, 625], ['BK', 625, 665], ['BSJ', 665, 700], ['MAKMAL BIOLOGI', 700, 818], ['BS BR', 818, 880], ['MAKMAL FIZIK', 880, 980], ['BS K', 980, 1090], ['MAKMAL KIMIA', 1090, 1195], ['STOR KIMIA', 1195, 1270]],
      [['UNIT B&K', 540, 625], ['T1', 625, 665], ['T2', 665, 700], ['BILIK DISIPLIN 2', 700, 805], ['5V1', 805, 880], ['5S1', 880, 962], ['5S2', 962, 1040], ['5K1', 1040, 1117], ['5K2', 1117, 1195], ['5K3', 1195, 1270]],
      [['5V2', 540, 625], ['BSI', 625, 665], ['4V2', 665, 742], ['2A', 742, 805], ['2B', 805, 880], ['2D', 880, 962], ['2J', 962, 1040], ['2K', 1040, 1117], ['2M', 1117, 1195], ['BS2', 1195, 1270]],
      [['3A', 540, 625], ['BILIK PENGAWAS', 625, 700], ['3B', 700, 805], ['3D', 805, 880], ['3J', 880, 962], ['3K', 962, 1040], ['3M', 1040, 1117], ['3P', 1117, 1195], ['3R', 1195, 1270]],
    ] },
  { nama: 'E', y: 395, koridor: 1, tanda: '#2e7d32', kumpulan: 'atas',
    tangga: [[1300, 1335]],
    aras: [
      [['KANTIN', 1270, 1500]],
      [['MS1', 1270, 1330], ['BS T1', 1330, 1378], ['MM', 1378, 1435], ['BILIK MAH KEE KIAT', 1435, 1520]],
      [['PERPUSTAKAAN', 1270, 1435]],
    ] },
  { nama: 'B', y: 885, koridor: -1, tanda: '#c62828', kumpulan: 'bawah',
    tangga: [[345, 380], [715, 750]],
    aras: [
      [['TEMPAT LETAK KERETA', 333, 545, 'ruang'], ['B1', 545, 582], ['B2', 582, 625], ['B3', 625, 680], ['B4', 680, 733], ['B5', 733, 757]],
      [['1R', 333, 425], ['BILIK PEND. ISLAM', 425, 547], ['B6', 547, 590], ['BILIK AGAMA & BILIK SOLAT', 590, 712], ['T7', 712, 757]],
      [['BILIK GERAKAN', 333, 425], ['B7', 425, 469], ['B8', 469, 513], ['B10', 513, 557], ['B9', 557, 600], ['BILIK GURU', 600, 697], ['B11', 697, 757]],
      [['1P', 333, 425], ['1M', 425, 547], ['P1', 547, 630, 'peralihan'], ['BILIK GEOGRAFI', 630, 712], ['T8', 712, 735], ['T9', 735, 757]],
      [['4K2', 333, 425], ['4K3', 425, 547], ['4V1', 547, 630], ['1K', 630, 712], ['T10', 712, 735], ['T11', 735, 757]],
    ] },
  { nama: 'C', y: 885, koridor: -1, tanda: '#ef6c00', kumpulan: 'bawah',
    tangga: [[1080, 1115]],
    aras: [
      [['BILIK PAM', 757, 813], ['1A', 813, 885], ['1B', 885, 962], ['1D', 962, 1040], ['1J', 1040, 1117], ['L6A2', 1117, 1197], ['L6A1', 1197, 1280], ['BILIK MING JIN', 1280, 1355], ['T4', 1355, 1397]],
      [['T6', 757, 813], ['U6SP', 813, 885], ['U6SB', 885, 962], ['U6A1', 962, 1040], ['U6A2', 1040, 1117], ['U6A3', 1117, 1197], ['L6A3', 1197, 1280], ['L6SB', 1280, 1355], ['T5', 1355, 1397]],
    ] },
  { nama: 'D', y: 885, koridor: -1, tanda: '#00838f', kumpulan: 'bawah',
    tangga: [[1420, 1455]],
    aras: [
      [['BILIK MASAKAN', 1397, 1505], ['BILIK SEMINAR', 1505, 1612]],
      [['BENGKEL E & E', 1397, 1505], ['BENGKEL RBT', 1505, 1612]],
      [['L6SP', 1397, 1505], ['BILIK TARIAN CINA', 1505, 1612]],
    ] },
];

// ---------- BLOK A (bangunan tengah, dilukis dari atas dalam pelan) ----------
// Aras setiap bilik dipadankan dengan senarai EMIS Blok A (5 aras).
// bilik = [nama, x0, y0, x1, y1, aras, jenis(pilihan)]
// tangga = [x0, y0, x1, y1, aras bawah, aras atas]
const BLOK_A = {
  nama: 'A', tanda: '#4527a0', kumpulan: 'A', bilAras: 5,
  kawasan: [333, 525, 835, 768],
  tangga: [[512, 525, 545, 560, 1, 5], [512, 733, 545, 768, 1, 1], [690, 700, 710, 740, 1, 1]],
  bilik: [
    // Aras 1 – EMIS: Ruang Serbaguna, 3 tangga
    ['DATARAN WAWASAN', 333, 525, 420, 768, 1, 'ruang'],
    ['FOYER', 512, 560, 545, 733, 1, 'ruang'],
    // Aras 2 – EMIS: Ruang Serbaguna, Makmal Sains Am, Makmal Kimia/Biologi/Fizik T6
    ['MAKMAL KIMIA T6', 422, 525, 468, 617, 2],
    ['MAKMAL BIOLOGI T6', 468, 525, 512, 617, 2],
    ['FOYER KIM POH', 422, 617, 512, 670, 2, 'ruang'],
    ['MAKMAL FIZIK T6', 422, 670, 468, 768, 2],
    ['MAKMAL SAINS T4/5', 468, 670, 512, 768, 2],
    // Aras 3 – EMIS: Makmal Komputer, Mesyuarat Utama, Pejabat Am, PK HEM, Pejabat Guru, Peperiksaan, Pengetua
    ['MK1', 545, 525, 590, 617, 3],
    ['A1', 590, 525, 612, 575, 3],
    ['A2', 590, 575, 612, 617, 3],
    ['A5', 612, 525, 635, 575, 3],
    ['A4', 612, 575, 635, 617, 3],
    ['A3', 590, 617, 612, 665, 3, 'pentadbiran'],
    ['BILIK PENGETUA', 545, 665, 590, 768, 3],
    ['PEJABAT AM', 590, 665, 612, 768, 3],
    ['BILIK GURU', 612, 617, 635, 768, 3],
    // Aras 4 – EMIS: Bilik APD, Stor Am, Serbaguna, Bilik Sejarah, Seni Visual
    ['APD', 635, 525, 660, 575, 4],
    ['STOR', 635, 575, 660, 617, 4],
    ['BILIK SENI 1', 660, 525, 685, 617, 4],
    ['BS3', 685, 525, 710, 575, 4],
    ['A9', 685, 575, 710, 617, 4],
    ['A6', 635, 690, 660, 768, 4],
    ['A7', 660, 690, 685, 768, 4],
    ['A8', 685, 617, 710, 768, 4],
    // Aras 5 – EMIS: Dewan Sekolah (Tertutup), Bilik Serbaguna x2, Bilik Geografi
    ['DEWAN SIYUAN', 710, 525, 805, 768, 5, 'dewan'],
    ['A11', 808, 525, 835, 617, 5],
    ['A10', 808, 617, 835, 690, 5],
    ['B.STEM', 808, 690, 835, 768, 5, 'makmal'],
  ],
};

// ---------- JEJANTAS (jambatan antara blok) – tiada dalam pelan ----------
// [x0, y0, x1, y1, aras]
const JEJANTAS = [];

// ---------- BANGUNAN & KAWASAN LAIN ----------
// [nama, x0, y0, x1, y1, tinggi (unit 3D), warna dinding, warna bumbung, jenis]
// jenis: bangunan | gelanggang | padang | laluan | pintu | papantanda
const LAIN = [
  ['PONDOK PENGAWAL', 85, 330, 140, 380, 3, WARNA.dinding, WARNA.bumbung, 'bangunan'],
  ['STADIUM', 1570, 476, 1645, 770, 9, WARNA.dinding, WARNA.bumbung, 'bangunan'],
  ['GELANGGANG BOLA KERANJANG', 135, 525, 260, 768, 0.06, '#3f8f7a', null, 'gelanggang'],
  ['PADANG SEKOLAH', 1073, 520, 1540, 768, 0.05, '#6cb85a', null, 'padang'],
  ['LALUAN INFO HEM', 70, 190, 420, 215, 3, WARNA.tiang, WARNA.jalur, 'laluan'],
  ['PINTU A', 60, 230, 60, 290, 2.2, WARNA.tiang, null, 'pintu'],
  ['PINTU B', 60, 960, 60, 1030, 2.2, WARNA.tiang, null, 'pintu'],
  ['PAPAN TANDA SEKOLAH', 75, 300, 75, 330, 3.2, WARNA.dinding, null, 'papantanda'],
];

// Sempadan pagar sekolah [x0, y0, x1, y1]
const SEMPADAN = [60, 180, 1660, 1085];

// Tempat Berkumpul (kecemasan)
const TEMPAT_BERKUMPUL = { nama: 'Padang Sekolah', x: 1300, y: 645, jejari: 65 };

// ---------- LALUAN KECEMASAN ----------
// Setiap laluan bermula di tangga (aras tertinggi), turun ke Aras 1, kemudian
// ikut titik-titik ke Tempat Berkumpul. pts = [[x, y, aras], ...]
// Murid dari koridor setiap aras berjalan ke tangga terdekat secara automatik.
const LALUAN = [
  { blok: 'G', aras: [1, 2, 3, 4, 5], pts: [[362, 474, 5], [362, 474, 1], [362, 505, 1], [1060, 505, 1], [1300, 645, 1]] },
  { blok: 'F', aras: [1, 2, 3, 4, 5], pts: [[657, 474, 5], [657, 474, 1], [657, 505, 1], [1060, 505, 1], [1300, 645, 1]] },
  { blok: 'F', aras: [1, 2, 3, 4, 5], pts: [[1062, 474, 5], [1062, 474, 1], [1062, 505, 1], [1300, 645, 1]] },
  { blok: 'E', aras: [1, 2, 3],       pts: [[1317, 474, 3], [1317, 474, 1], [1317, 505, 1], [1300, 645, 1]] },
  { blok: 'A', aras: [1, 2, 3, 4, 5], pts: [[528, 542, 5], [528, 542, 1], [528, 505, 1], [1060, 505, 1], [1300, 645, 1]] },
  { blok: 'B', aras: [1, 2, 3, 4, 5], pts: [[362, 806, 5], [362, 806, 1], [362, 782, 1], [1060, 782, 1], [1300, 645, 1]] },
  { blok: 'B', aras: [1, 2, 3, 4, 5], pts: [[732, 806, 5], [732, 806, 1], [732, 782, 1], [1060, 782, 1], [1300, 645, 1]] },
  { blok: 'C', aras: [1, 2],          pts: [[1097, 806, 2], [1097, 806, 1], [1097, 782, 1], [1300, 645, 1]] },
  { blok: 'D', aras: [1, 2, 3],       pts: [[1437, 806, 3], [1437, 806, 1], [1437, 782, 1], [1300, 645, 1]] },
];

// ---------- GURU KELAS / PENYELARAS BILIK (pilihan) ----------
// Contoh: '5K2': 'Pn. Tan (Guru Kelas)'. Biarkan kosong jika tiada.
const PENYELARAS = {
};

// ---------- POKOK ----------
const deret = (x0, x1, y, jarak) => { const a = []; for (let x = x0; x <= x1; x += jarak) a.push([x, y]); return a; };
const lajur = (x, y0, y1, jarak) => { const a = []; for (let y = y0; y <= y1; y += jarak) a.push([x, y]); return a; };
const POKOK = [
  ...deret(130, 1640, 1055, 75),
  ...deret(470, 1600, 300, 95),
  ...lajur(100, 800, 940, 45),
  ...lajur(1645, 800, 1000, 50),
  ...lajur(1552, 560, 740, 60),
];

// =====================================================================
//  KOD PROGRAM – tidak perlu diubah
// =====================================================================
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const H = TINGGI_ARAS;
const wx = (p) => (p - PUSAT[0]) * SKALA;
const wz = (p) => (p - PUSAT[1]) * SKALA;
const tinggiAras = (a) => (a - 1) * H;

// ---------- Pemandangan ----------
const bekas = document.getElementById('kanvas');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
bekas.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#dcecf7');
scene.fog = new THREE.Fog('#dcecf7', 260, 700);
const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 2000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
controls.maxPolarAngle = Math.PI * 0.47;
controls.minDistance = 6;
controls.maxDistance = 420;
controls.screenSpacePanning = false;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

scene.add(new THREE.HemisphereLight(0xffffff, 0x7d8f68, 1.9));
const matahari = new THREE.DirectionalLight(0xffffff, 1.7);
matahari.position.set(-60, 120, 90);
scene.add(matahari);

// ---------- Bahan & tekstur ----------
const cacheBahan = new Map();
function bahan(warna, opsyen = {}) {
  const k = warna + JSON.stringify(opsyen);
  if (!cacheBahan.has(k)) cacheBahan.set(k, new THREE.MeshLambertMaterial({ color: warna, ...opsyen }));
  return cacheBahan.get(k);
}
function tekstur(kanvas) {
  const t = new THREE.CanvasTexture(kanvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function campur(h1, h2, t) { return '#' + new THREE.Color(h1).lerp(new THREE.Color(h2), t).getHexString(); }

// Tulis teks supaya muat dalam kotak (balut baris jika perlu)
function tulisMuat(ctx, teks, cx, cy, maxW, maxH, maxSaiz = 64) {
  const kata = String(teks).split(/\s+/);
  for (let s = maxSaiz; s >= 8; s -= 2) {
    ctx.font = `700 ${s}px system-ui, sans-serif`;
    const baris = []; let semasa = '';
    for (const k of kata) {
      const cuba = semasa ? semasa + ' ' + k : k;
      if (ctx.measureText(cuba).width <= maxW || !semasa) semasa = cuba; else { baris.push(semasa); semasa = k; }
    }
    if (semasa) baris.push(semasa);
    const lebar = Math.max(...baris.map((b) => ctx.measureText(b).width));
    if (lebar <= maxW && baris.length * s * 1.1 <= maxH) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      baris.forEach((b, i) => ctx.fillText(b, cx, cy + (i - (baris.length - 1) / 2) * s * 1.1));
      return;
    }
  }
}

function kanvasDinding(nama, warnaKat, nisbah) {
  const h = 128, w = Math.round(Math.min(512, Math.max(48, h * nisbah)));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = WARNA.dinding; x.fillRect(0, 0, w, h);
  x.fillStyle = WARNA.jalur; x.fillRect(0, 0, w, 7); x.fillRect(0, h - 12, w, 12);
  x.fillStyle = WARNA.tiang; x.fillRect(0, 0, 4, h); x.fillRect(w - 4, 0, 4, h);
  x.fillStyle = warnaKat; x.fillRect(w * 0.12, 16, w * 0.76, 13);   // jalur kategori
  x.fillStyle = WARNA.teks;
  tulisMuat(x, nama, w / 2, 70, w - 14, h - 52, 46);
  return tekstur(c);
}
function kanvasLantai(nama, warnaKat, nisbah) {
  const h = 128, w = Math.round(Math.min(512, Math.max(48, h * nisbah)));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = campur(warnaKat, '#ffffff', 0.45); x.fillRect(0, 0, w, h);
  x.strokeStyle = WARNA.tiang; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
  x.fillStyle = '#222';
  tulisMuat(x, nama, w / 2, h / 2, w - 12, h - 12, 52);
  return tekstur(c);
}

function sprite(teks, { latar = '#5e4b8b', warna = '#fff', tinggi = 2.6, tembus = false, teks2 = null } = {}) {
  const c = document.createElement('canvas');
  const x = c.getContext('2d');
  const saiz = 56;
  x.font = `800 ${saiz}px system-ui, sans-serif`;
  const w1 = x.measureText(teks).width;
  let w2 = 0;
  if (teks2) { x.font = `600 ${saiz * 0.6}px system-ui, sans-serif`; w2 = x.measureText(teks2).width; }
  c.width = Math.ceil(Math.max(w1, w2) + 48); c.height = teks2 ? 120 : 84;
  x.fillStyle = latar; x.beginPath(); x.roundRect(2, 2, c.width - 4, c.height - 4, 18); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke();
  x.fillStyle = warna; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `800 ${saiz}px system-ui, sans-serif`;
  x.fillText(teks, c.width / 2, teks2 ? 44 : c.height / 2 + 2);
  if (teks2) { x.font = `600 ${saiz * 0.6}px system-ui, sans-serif`; x.fillText(teks2, c.width / 2, 92); }
  const m = new THREE.SpriteMaterial({ map: tekstur(c), depthTest: !tembus, transparent: true });
  const s = new THREE.Sprite(m);
  const t = tinggi * (teks2 ? 1.4 : 1);
  s.scale.set(t * c.width / c.height, t, 1);
  if (tembus) s.renderOrder = 1000;
  return s;
}

// ---------- Kategori bilik ----------
function kenalJenis(kod, penuh) {
  const s = (kod + ' ' + penuh).toUpperCase();
  const m = kod.match(/^([1-5])[A-Z]/);
  if (m) return 't' + m[1];
  if (/^[LU]6/.test(kod)) return 't6';
  if (/TANDAS/.test(s)) return 'tandas';
  if (/STOR/.test(s)) return 'stor';
  if (/KANTIN|KOPERASI/.test(s)) return 'kantin';
  if (/MAKMAL|STEM|BENGKEL|STUDIO/.test(s)) return 'makmal';
  if (/DEWAN|STADIUM/.test(s)) return 'dewan';
  if (/PENGETUA|PEJABAT|GURU|\bPK\b|DATA|PEPERIKSAAN|\bSU\b|PIBG|B&K|PENGAWAS|GERAKAN|MESYUARAT|DISIPLIN|PENGAWAL|SPBT/.test(s)) return 'pentadbiran';
  if (/LETAK KERETA|DATARAN|FOYER|RUANG|LALUAN|PADANG|GELANGGANG/.test(s)) return 'ruang';
  return 'khas';
}

// ---------- Kumpulan untuk sorok aras ----------
const objekAras = { 1: [], 2: [], 3: [], 4: [], 5: [] };
const objekBumbung = [];
const bolehTekan = [];   // bilik, tangga & bangunan yang boleh ditekan
const kotakTapak = new THREE.Box3(), kotakBangunan = new THREE.Box3();

function tambah(obj, aras) {
  scene.add(obj);
  if (aras) objekAras[aras].push(obj); else if (aras === 0) objekBumbung.push(obj);
  return obj;
}

// Bilik (kotak) – px ialah koordinat piksel pelan
function binaBilik({ kod, jenis, blok, aras, x0, z0, x1, z1, tinggi = H - 0.3, asas = null }) {
  const penuh = NAMA_PENUH[kod] || '';
  const kat = jenis || kenalJenis(kod, penuh);
  const warnaKat = (KATEGORI[kat] || KATEGORI.khas).warna;
  const w = (x1 - x0) * SKALA - 0.12, d = (z1 - z0) * SKALA - 0.12;
  const yAsas = asas ?? tinggiAras(aras) + 0.25;
  const texD = kanvasDinding(kod, warnaKat, w / tinggi);
  const texS = kanvasDinding(kod, warnaKat, d / tinggi);
  const texL = kanvasLantai(kod, warnaKat, w / d);
  const mat = [
    new THREE.MeshLambertMaterial({ map: texS }), new THREE.MeshLambertMaterial({ map: texS }),
    new THREE.MeshLambertMaterial({ map: texL }), bahan(WARNA.lantai),
    new THREE.MeshLambertMaterial({ map: texD }), new THREE.MeshLambertMaterial({ map: texD }),
  ];
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, tinggi, d), mat);
  m.position.set(wx((x0 + x1) / 2), yAsas + tinggi / 2, wz((z0 + z1) / 2));
  m.userData = { kod, penuh, jenis: kat, blok, aras, px: (x0 + x1) / 2, pz: (z0 + z1) / 2 };
  tambah(m, aras);
  bolehTekan.push(m);
  return m;
}

function kotak(w, h, d, warna, x, y, z, aras, opsyen) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bahan(warna, opsyen));
  m.position.set(x, y, z);
  return tambah(m, aras);
}

// Tiang (InstancedMesh supaya laju)
const senaraiTiang = {}; // aras -> [ [x,z,yBawah,tinggi], ... ]
function tiang(x, z, aras, tinggi = H) { (senaraiTiang[aras] ||= []).push([x, z, tinggiAras(aras), tinggi]); }

// Bumbung limas / pelana
function geomBumbung(w, d, h, jenis) {
  const hw = w / 2, hd = d / 2;
  const r = jenis === 'pelana' ? hw : Math.max(hw - hd, 0.01);
  const A = [-hw, 0, -hd], B = [hw, 0, -hd], C = [hw, 0, hd], D = [-hw, 0, hd], R1 = [-r, h, 0], R2 = [r, h, 0];
  const seg = [D, C, R2, D, R2, R1, B, A, R1, B, R1, R2, C, B, R2, A, D, R1].flat();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  g.computeVertexNormals();
  return g;
}
function bumbung(x0, z0, x1, z1, yAsas, tinggi = 3) {
  const lebih = 0.7;
  const w = (x1 - x0) * SKALA + lebih * 2, d = (z1 - z0) * SKALA + lebih * 2;
  const m = new THREE.Mesh(geomBumbung(w, d, Math.min(tinggi, d * 0.45), JENIS_BUMBUNG), bahan(WARNA.bumbung, { side: THREE.DoubleSide }));
  m.position.set(wx((x0 + x1) / 2), yAsas, wz((z0 + z1) / 2));
  tambah(m, 0);
  // siling bumbung (papak) supaya tidak nampak lompang
  const p = kotak(w - lebih, 0.25, d - lebih, WARNA.jalur, m.position.x, yAsas + 0.05, m.position.z, null);
  objekBumbung.push(p);
  return m;
}

// ---------- Bina blok berderet ----------
const infoBlok = {};
for (const b of BLOK) {
  const bil = b.aras.length;
  const zB0 = b.y - DALAM_BILIK / 2, zB1 = b.y + DALAM_BILIK / 2;
  const [zK0, zK1] = b.koridor === 1 ? [zB1, zB1 + LEBAR_KORIDOR] : [zB0 - LEBAR_KORIDOR, zB0];
  const [zT0, zT1] = b.koridor === 1 ? [zK1, zK1 + DALAM_TANGGA] : [zK0 - DALAM_TANGGA, zK0];
  const tepiLuar = b.koridor === 1 ? zK1 : zK0;
  let xMin = Infinity, xMax = -Infinity;
  b.aras.forEach((senarai, i) => {
    const a = i + 1;
    let x0a = Infinity, x1a = -Infinity;
    for (const [kod, x0, x1, jenis] of senarai) {
      binaBilik({ kod, jenis, blok: b.nama, aras: a, x0, z0: zB0, x1, z1: zB1 });
      x0a = Math.min(x0a, x0); x1a = Math.max(x1a, x1);
    }
    xMin = Math.min(xMin, x0a); xMax = Math.max(xMax, x1a);
    const len = (x1a - x0a) * SKALA, cx = wx((x0a + x1a) / 2);
    // lantai aras (bilik + koridor)
    const zl0 = Math.min(zB0, zK0), zl1 = Math.max(zB1, zK1);
    kotak(len, 0.25, (zl1 - zl0) * SKALA, WARNA.lantai, cx, tinggiAras(a) + 0.125, wz((zl0 + zl1) / 2), a);
    // tembok koridor (aras 2 ke atas) + jalur ungu di atas tembok
    if (a >= 2) {
      const zt = wz(tepiLuar) - 0.08 * b.koridor;
      kotak(len, 1.0, 0.16, WARNA.dinding, cx, tinggiAras(a) + 0.75, zt, a);
      kotak(len, 0.14, 0.22, WARNA.jalur, cx, tinggiAras(a) + 1.3, zt, a);
    }
    // tiang di tepi koridor
    for (let x = x0a; x <= x1a + 0.5; x += 45) tiang(wx(Math.min(x, x1a)) , wz(tepiLuar), a);
  });
  // tangga di setiap aras (menonjol keluar dari koridor)
  for (const [x0, x1] of b.tangga) {
    for (let a = 1; a <= bil; a++) {
      const m = binaBilik({ kod: 'TANGGA', jenis: 'tangga', blok: b.nama, aras: a, x0, z0: zT0, x1, z1: zT1, tinggi: H - 0.05, asas: tinggiAras(a) });
      m.userData.penuh = 'Tangga';
    }
  }
  // bumbung atas aras tertinggi
  const atas = b.aras[bil - 1];
  const xr0 = Math.min(...atas.map((r) => r[1])), xr1 = Math.max(...atas.map((r) => r[2]));
  const zr0 = Math.min(zB0, zK0), zr1 = Math.max(zB1, zK1);
  bumbung(xr0, zr0, xr1, zr1, bil * H + 0.1, 3.2);
  for (const [x0, x1] of b.tangga) bumbung(x0, zT0, x1, zT1, bil * H + 0.1, 1.4);
  // papan nama blok
  const s = sprite(b.papan || 'BLOK ' + b.nama, { latar: b.tanda, tinggi: 2.4 });
  s.position.set(wx((xr0 + xr1) / 2), bil * H + 5.2, wz(b.y));
  scene.add(s);
  infoBlok[b.nama] = { kumpulan: b.kumpulan, bilAras: bil, korY: (zK0 + zK1) / 2, jenisBlok: 'deret' };
}

// ---------- Bina Blok A ----------
{
  const A = BLOK_A, [kx0, kz0, kx1, kz1] = A.kawasan;
  const w = (kx1 - kx0) * SKALA, d = (kz1 - kz0) * SKALA, cx = wx((kx0 + kx1) / 2), cz = wz((kz0 + kz1) / 2);
  for (let a = 1; a <= A.bilAras; a++) {
    kotak(w, 0.25, d, WARNA.lantai, cx, tinggiAras(a) + 0.125, cz, a);
    if (a >= 2) {
      // tembok tepi lantai
      kotak(w, 1.0, 0.16, WARNA.dinding, cx, tinggiAras(a) + 0.75, wz(kz0) + 0.08, a);
      kotak(w, 1.0, 0.16, WARNA.dinding, cx, tinggiAras(a) + 0.75, wz(kz1) - 0.08, a);
      kotak(0.16, 1.0, d, WARNA.dinding, wx(kx0) + 0.08, tinggiAras(a) + 0.75, cz, a);
      kotak(0.16, 1.0, d, WARNA.dinding, wx(kx1) - 0.08, tinggiAras(a) + 0.75, cz, a);
      kotak(w, 0.14, 0.22, WARNA.jalur, cx, tinggiAras(a) + 1.3, wz(kz0) + 0.08, a);
      kotak(w, 0.14, 0.22, WARNA.jalur, cx, tinggiAras(a) + 1.3, wz(kz1) - 0.08, a);
    }
    for (let x = kx0; x <= kx1 + 0.5; x += 45) { tiang(wx(Math.min(x, kx1)), wz(kz0), a); tiang(wx(Math.min(x, kx1)), wz(kz1), a); }
    for (let z = kz0 + 45; z < kz1; z += 45) { tiang(wx(kx0), wz(z), a); tiang(wx(kx1), wz(z), a); }
  }
  for (const [kod, x0, z0, x1, z1, aras, jenis] of A.bilik) binaBilik({ kod, jenis, blok: 'A', aras, x0, z0, x1, z1 });
  for (const [x0, z0, x1, z1, aDari, aHingga] of A.tangga) {
    for (let a = aDari; a <= aHingga; a++) {
      const m = binaBilik({ kod: 'TANGGA', jenis: 'tangga', blok: 'A', aras: a, x0, z0, x1, z1, tinggi: H - 0.05, asas: tinggiAras(a) });
      m.userData.penuh = 'Tangga';
    }
  }
  bumbung(kx0, kz0, kx1, kz1, A.bilAras * H + 0.1, 4.5);
  const s = sprite('BLOK A', { latar: A.tanda, tinggi: 2.4 });
  s.position.set(cx, A.bilAras * H + 7, cz);
  scene.add(s);
  infoBlok.A = { kumpulan: 'A', bilAras: A.bilAras, jenisBlok: 'petak' };
}

// ---------- Jejantas ----------
for (const [x0, z0, x1, z1, a] of JEJANTAS) {
  const w = (x1 - x0) * SKALA, d = (z1 - z0) * SKALA, cx = wx((x0 + x1) / 2), cz = wz((z0 + z1) / 2);
  kotak(w, 0.25, d, WARNA.lantai, cx, tinggiAras(a) + 0.125, cz, a);
  if (w > d) { kotak(w, 1, 0.16, WARNA.dinding, cx, tinggiAras(a) + 0.75, wz(z0), a); kotak(w, 1, 0.16, WARNA.dinding, cx, tinggiAras(a) + 0.75, wz(z1), a); }
  else { kotak(0.16, 1, d, WARNA.dinding, wx(x0), tinggiAras(a) + 0.75, cz, a); kotak(0.16, 1, d, WARNA.dinding, wx(x1), tinggiAras(a) + 0.75, cz, a); }
}

// Tiang sebagai InstancedMesh, satu bagi setiap aras
{
  const g = new THREE.BoxGeometry(0.4, 1, 0.4);
  const mtx = new THREE.Matrix4();
  for (const a of Object.keys(senaraiTiang)) {
    const L = senaraiTiang[a];
    const im = new THREE.InstancedMesh(g, bahan(WARNA.tiang), L.length);
    L.forEach(([x, z, y, t], i) => { mtx.makeScale(1, t, 1); mtx.setPosition(x, y + t / 2, z); im.setMatrixAt(i, mtx); });
    tambah(im, +a);
  }
}

// ---------- Tanah, kawasan sekolah, padang ----------
{
  const rumput = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), bahan('#7fbf62'));
  rumput.rotation.x = -Math.PI / 2; rumput.position.y = -0.05; scene.add(rumput);
  const [x0, z0, x1, z1] = SEMPADAN;
  const tapak = new THREE.Mesh(new THREE.PlaneGeometry((x1 - x0) * SKALA, (z1 - z0) * SKALA), bahan('#d8d8d2'));
  tapak.rotation.x = -Math.PI / 2; tapak.position.set(wx((x0 + x1) / 2), 0, wz((z0 + z1) / 2)); scene.add(tapak);
  kotakTapak.set(new THREE.Vector3(wx(x0), 0, wz(z0)), new THREE.Vector3(wx(x1), 0, wz(z1)));
  kotakBangunan.set(new THREE.Vector3(wx(333), 0, wz(355)), new THREE.Vector3(wx(1612), 5 * H + 4, wz(925)));
}

function kanvasPadang(w, h, jenis) {
  const c = document.createElement('canvas'); c.width = Math.round(512 * Math.min(1, w / h)) || 256; c.height = Math.round(512 * Math.min(1, h / w)) || 256;
  const x = c.getContext('2d'), W = c.width, Hh = c.height;
  if (jenis === 'padang') {
    x.fillStyle = '#6cb85a'; x.fillRect(0, 0, W, Hh);
    x.strokeStyle = '#fff'; x.lineWidth = 4;
    x.strokeRect(W * 0.08, Hh * 0.12, W * 0.84, Hh * 0.76);
    x.beginPath(); x.moveTo(W / 2, Hh * 0.12); x.lineTo(W / 2, Hh * 0.88); x.stroke();
    x.beginPath(); x.arc(W / 2, Hh / 2, Hh * 0.14, 0, Math.PI * 2); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.85)'; tulisMuat(x, 'PADANG SEKOLAH', W / 2, Hh * 0.28, W * 0.7, Hh * 0.12, 40);
  } else {
    x.fillStyle = '#3f8f7a'; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#d9784a'; x.fillRect(W * 0.08, Hh * 0.06, W * 0.84, Hh * 0.88);
    x.strokeStyle = '#fff'; x.lineWidth = 4;
    x.strokeRect(W * 0.08, Hh * 0.06, W * 0.84, Hh * 0.88);
    x.beginPath(); x.moveTo(W * 0.08, Hh / 2); x.lineTo(W * 0.92, Hh / 2); x.stroke();
    x.beginPath(); x.arc(W / 2, Hh / 2, W * 0.15, 0, Math.PI * 2); x.stroke();
  }
  return tekstur(c);
}

// ---------- Bangunan & kawasan lain ----------
for (const [nama, x0, z0, x1, z1, tinggi, wDinding, wBumbung, jenis] of LAIN) {
  const cx = wx((x0 + x1) / 2), cz = wz((z0 + z1) / 2);
  const w = Math.max((x1 - x0) * SKALA, 0.3), d = Math.max((z1 - z0) * SKALA, 0.3);
  if (jenis === 'bangunan') {
    const m = binaBilik({ kod: nama, blok: '-', aras: 1, x0, z0, x1, z1, tinggi, asas: 0 });
    m.userData.lain = true;
    objekAras[1].splice(objekAras[1].indexOf(m), 1); // sentiasa kelihatan
    if (wBumbung) {
      const r = new THREE.Mesh(geomBumbung(w + 1, d + 1, Math.min(3, Math.min(w, d) * 0.45), JENIS_BUMBUNG), bahan(wBumbung, { side: THREE.DoubleSide }));
      r.position.set(cx, tinggi, cz); scene.add(r);
    }
  } else if (jenis === 'gelanggang' || jenis === 'padang') {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, tinggi, d), [bahan(wDinding), bahan(wDinding), new THREE.MeshLambertMaterial({ map: kanvasPadang(w, d, jenis) }), bahan(wDinding), bahan(wDinding), bahan(wDinding)]);
    m.position.set(cx, tinggi / 2, cz);
    m.userData = { kod: nama, penuh: '', jenis: 'ruang', blok: '-', aras: 1, px: (x0 + x1) / 2, pz: (z0 + z1) / 2, lain: true };
    scene.add(m); bolehTekan.push(m);
  } else if (jenis === 'laluan') {
    const atap = kotak(w, 0.2, d, wBumbung, cx, tinggi, cz, null);
    for (let x = x0; x <= x1; x += 50) { kotak(0.25, tinggi, 0.25, wDinding, wx(x), tinggi / 2, wz(z0) + 0.2, null); kotak(0.25, tinggi, 0.25, wDinding, wx(x), tinggi / 2, wz(z1) - 0.2, null); }
    atap.userData = { kod: nama, penuh: 'Laluan berbumbung', jenis: 'ruang', blok: '-', aras: 1, px: (x0 + x1) / 2, pz: (z0 + z1) / 2, lain: true };
    bolehTekan.push(atap);
  } else if (jenis === 'pintu') {
    kotak(0.9, tinggi + 0.6, 0.9, WARNA.dinding, cx, (tinggi + 0.6) / 2, wz(z0), null);
    kotak(0.9, tinggi + 0.6, 0.9, WARNA.dinding, cx, (tinggi + 0.6) / 2, wz(z1), null);
    const g = kotak(0.12, tinggi * 0.75, d * 0.48, '#5d5d6b', cx, tinggi * 0.4, wz(z0) + d * 0.26, null); // pagar gelongsor separuh terbuka
    g.userData = { kod: nama, penuh: 'Pintu pagar', jenis: 'ruang', blok: '-', aras: 1, px: x0, pz: (z0 + z1) / 2, lain: true };
    bolehTekan.push(g);
    const s = sprite(nama, { latar: '#455a64', tinggi: 1.6 }); s.position.set(cx - 3, tinggi + 2.2, cz); scene.add(s);
  } else if (jenis === 'papantanda') {
    const c = document.createElement('canvas'); c.width = 512; c.height = 200;
    const x = c.getContext('2d');
    x.fillStyle = WARNA.dinding; x.fillRect(0, 0, 512, 200);
    x.fillStyle = WARNA.jalur; x.fillRect(0, 0, 512, 14); x.fillRect(0, 186, 512, 14);
    x.fillStyle = '#4a2f7a'; tulisMuat(x, SEKOLAH.namaCina, 256, 62, 480, 60, 50);
    tulisMuat(x, SEKOLAH.namaPenuh, 256, 138, 480, 70, 40);
    const papan = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.8, d), [new THREE.MeshLambertMaterial({ map: tekstur(c) }), new THREE.MeshLambertMaterial({ map: tekstur(c) }), bahan(WARNA.jalur), bahan(WARNA.jalur), bahan(WARNA.jalur), bahan(WARNA.jalur)]);
    papan.position.set(cx, tinggi - 0.6, cz); scene.add(papan);
    kotak(0.3, tinggi - 1.5, 0.3, WARNA.tiang, cx, (tinggi - 1.5) / 2, wz(z0) + 0.3, null);
    kotak(0.3, tinggi - 1.5, 0.3, WARNA.tiang, cx, (tinggi - 1.5) / 2, wz(z1) - 0.3, null);
    papan.userData = { kod: nama, penuh: SEKOLAH.namaPenuh, jenis: 'ruang', blok: '-', aras: 1, px: x0, pz: (z0 + z1) / 2, lain: true };
    bolehTekan.push(papan);
  }
}
// label sprite untuk kawasan terbuka utama
for (const [teks, px, pz, t] of [['PADANG SEKOLAH', 1306, 600, 1], ['STADIUM', 1607, 620, 11], ['GELANGGANG', 197, 646, 1], ['PONDOK PENGAWAL', 112, 355, 4.5]]) {
  const s = sprite(teks, { latar: 'rgba(40,60,40,.75)', tinggi: 1.7 }); s.position.set(wx(px), t + 1.5, wz(pz)); scene.add(s);
}

// ---------- Pagar sempadan ----------
{
  const [x0, z0, x1, z1] = SEMPADAN;
  const pintu = LAIN.filter((l) => l[8] === 'pintu');
  const sisi = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x0, z1, x1, z1], [x0, z0, x0, z1]];
  const tiangPagar = [];
  const gRel = [];
  for (const [ax, az, bx, bz] of sisi) {
    // bahagikan sisi kepada segmen, buang bahagian pintu
    let segmen = [[0, 1]];
    const L = Math.hypot(bx - ax, bz - az);
    for (const p of pintu) {
      if (ax === bx && p[1] === ax) {
        const t0 = (p[2] - az) / (bz - az), t1 = (p[4] - az) / (bz - az);
        segmen = segmen.flatMap(([s, e]) => (t1 <= s || t0 >= e) ? [[s, e]] : [[s, t0], [t1, e]].filter(([u, v]) => v - u > 0.001));
      }
    }
    for (const [s, e] of segmen) {
      const px0 = ax + (bx - ax) * s, pz0 = az + (bz - az) * s, px1 = ax + (bx - ax) * e, pz1 = az + (bz - az) * e;
      const len = Math.hypot(px1 - px0, pz1 - pz0) * SKALA;
      const n = Math.max(1, Math.round(len / 2.5));
      for (let i = 0; i <= n; i++) tiangPagar.push([wx(px0 + (px1 - px0) * i / n), wz(pz0 + (pz1 - pz0) * i / n)]);
      const mendatar = pz0 === pz1;
      for (const y of [0.5, 1.7]) gRel.push([wx((px0 + px1) / 2), y, wz((pz0 + pz1) / 2), mendatar ? len : 0.08, mendatar ? 0.08 : len]);
      void L;
    }
  }
  const mtx = new THREE.Matrix4();
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 2, 0.15), bahan(WARNA.pagar), tiangPagar.length);
  tiangPagar.forEach(([x, z], i) => { mtx.makeTranslation(x, 1, z); im.setMatrixAt(i, mtx); });
  scene.add(im);
  for (const [x, y, z, w, d] of gRel) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), bahan('#ffffff')); m.position.set(x, y, z); scene.add(m); }
}

// ---------- Pokok ----------
{
  const batang = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.25, 2, 6), bahan('#7a5230'), POKOK.length);
  const daun = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.6, 0), bahan('#3f8f3a', { flatShading: true }), POKOK.length);
  const mtx = new THREE.Matrix4();
  POKOK.forEach(([x, z], i) => {
    const s = 0.85 + ((i * 37) % 10) / 25;
    mtx.makeScale(s, s, s); mtx.setPosition(wx(x), s, wz(z)); batang.setMatrixAt(i, mtx);
    mtx.makeScale(s, s * 1.2, s); mtx.setPosition(wx(x), 2.6 * s, wz(z)); daun.setMatrixAt(i, mtx);
  });
  scene.add(batang, daun);
}

// =====================================================================
//  INTERAKSI
// =====================================================================
const el = (id) => document.getElementById(id);
const panel = el('panel');
let arasDipilih = 0;          // 0 = Semua
let bilikDipilih = null;
let modKecemasan = false;
let perluRender = true;

function labelJenis(ud) { return (KATEGORI[ud.jenis] || KATEGORI.khas).label; }
function namaPapar(ud) { return ud.penuh && ud.penuh !== ud.kod && ud.kod !== 'TANGGA' ? `${ud.kod} – ${ud.penuh}` : (ud.kod === 'TANGGA' ? 'Tangga' : ud.kod); }
function kelihatan(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }

// Butang aras
const maxAras = 5;
const bAras = el('butangAras');
for (let n = 0; n <= maxAras; n++) {
  const b = document.createElement('button');
  b.textContent = n === 0 ? 'Semua' : 'Aras ' + n;
  b.dataset.aras = n;
  b.onclick = () => pilihAras(n);
  bAras.appendChild(b);
}
function pilihAras(n) {
  arasDipilih = n;
  for (let a = 1; a <= maxAras; a++) for (const o of objekAras[a]) o.visible = n === 0 || a <= n;
  for (const o of objekBumbung) o.visible = n === 0;
  [...bAras.children].forEach((b) => b.classList.toggle('aktif', +b.dataset.aras === n));
  if (modKecemasan) binaLaluan();
  perluRender = true;
}

// ---------- Kamera ----------
const sasaranAnim = { aktif: false };
function arahKamera() {
  const r = bekas.clientWidth / Math.max(1, bekas.clientHeight);
  // telefon menegak: lihat dari sisi Pintu A supaya bangunan panjang memenuhi skrin
  return r < 1 ? new THREE.Vector3(-1, 1.05, 0.1).normalize() : new THREE.Vector3(-0.08, 1.15, 0.85).normalize();
}
function sudutKotak(k) {
  const t = [];
  for (const x of [k.min.x, k.max.x]) for (const y of [k.min.y, k.max.y]) for (const z of [k.min.z, k.max.z]) t.push(new THREE.Vector3(x, y, z));
  return t;
}
// Cari jarak & titik tengah kamera supaya seluruh sekolah muat dalam skrin
function kedudukanPenuh() {
  const arah = arahKamera();
  const titik = [...sudutKotak(kotakTapak), ...sudutKotak(kotakBangunan)];
  const sasaran = kotakTapak.getCenter(new THREE.Vector3()); sasaran.y = 0;
  const cam = camera.clone();
  const letak = (d) => { cam.position.copy(sasaran).addScaledVector(arah, d); cam.lookAt(sasaran); cam.updateMatrixWorld(); };
  const had = (d) => { letak(d); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of titik) { const v = p.clone().project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } return { x0, x1, y0, y1 }; };
  let d = 200;
  for (let ulang = 0; ulang < 3; ulang++) {
    let lo = 5, hi = 2000;
    for (let i = 0; i < 32; i++) { const mid = (lo + hi) / 2; const b = had(mid); (b.x1 - b.x0 <= 1.9 && b.y1 - b.y0 <= 1.86) ? hi = mid : lo = mid; }
    d = hi;
    const b = had(d);
    const tinggiDunia = d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), lebarDunia = tinggiDunia * camera.aspect;
    const kanan = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), atas = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    // anjak titik tengah supaya model betul-betul di tengah skrin
    sasaran.addScaledVector(kanan, (b.x0 + b.x1) / 2 * lebarDunia);
    sasaran.addScaledVector(atas, (b.y0 + b.y1) / 2 * tinggiDunia);
  }
  return { sasaran, kedudukan: sasaran.clone().addScaledVector(arah, d) };
}
function terbang(sasaran, kedudukan, masa = 700) {
  Object.assign(sasaranAnim, { aktif: true, mula: performance.now(), masa, t0: controls.target.clone(), p0: camera.position.clone(), t1: sasaran, p1: kedudukan });
}
function paparanPenuh(anim = true) {
  const { sasaran, kedudukan } = kedudukanPenuh();
  if (anim) terbang(sasaran, kedudukan); else { controls.target.copy(sasaran); camera.position.copy(kedudukan); controls.update(); perluRender = true; }
}
function terbangKeBilik(m) {
  const t = m.getWorldPosition(new THREE.Vector3());
  const arah = camera.position.clone().sub(controls.target).normalize();
  if (arah.y < 0.55) { arah.y = 0.55; arah.normalize(); }
  terbang(t, t.clone().addScaledVector(arah, 95));
}

// ---------- Sorotan bilik dipilih ----------
const bahanSorot = new THREE.LineBasicMaterial({ color: 0xffd600, depthTest: false, transparent: true });
let garisSorot = null;
function sorot(m) {
  if (bilikDipilih) for (const mat of [].concat(bilikDipilih.material)) mat.emissive?.setHex(0x000000);
  if (garisSorot) { garisSorot.parent?.remove(garisSorot); garisSorot = null; }
  bilikDipilih = m;
  if (m) {
    for (const mat of [].concat(m.material)) if (mat.emissive && !cacheBahanNilai(mat)) mat.emissive.setHex(0x6a5200);
    garisSorot = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), bahanSorot);
    garisSorot.renderOrder = 1001; garisSorot.scale.setScalar(1.02);
    m.add(garisSorot);
  }
  perluRender = true;
}
function cacheBahanNilai(mat) { for (const v of cacheBahan.values()) if (v === mat) return true; return false; }

// ---------- Panel ----------
function tutupPanel() {
  panel.hidden = true; panel.innerHTML = '';
  sorot(null);
  if (modKecemasan) { binaLaluan(); paparPanelKecemasan(); }
}
function butangTutup() {
  const b = document.createElement('button'); b.className = 'tutup'; b.textContent = '✕'; b.setAttribute('aria-label', 'Tutup');
  b.onclick = tutupPanel; return b;
}
function paparPanelBilik(m) {
  panel.classList.remove('ringkas');
  const ud = m.userData;
  const kat = KATEGORI[ud.jenis] || KATEGORI.khas;
  const guru = PENYELARAS[ud.kod];
  let h = `<h2>${namaPapar(ud)}</h2>`;
  if (ud.lain) h += `<div><span class="jalur" style="background:${kat.warna}"></span>${ud.penuh || labelJenis(ud)}</div>`;
  else h += `<div>Blok <b>${ud.blok}</b> · Aras <b>${ud.aras}</b></div><div><span class="jalur" style="background:${kat.warna}"></span>${kat.label}</div>`;
  if (guru) h += `<div>Guru / penyelaras: <b>${guru}</b></div>`;
  if (modKecemasan && !ud.lain) h += `<div class="kecemasan">Dari <b>${ud.kod === 'TANGGA' ? 'Tangga' : ud.kod}</b> (Blok ${ud.blok}, Aras ${ud.aras}): ${arahanLaluan(ud)}</div>`;
  panel.innerHTML = h; panel.prepend(butangTutup()); panel.hidden = false;
}
function paparPanelSenarai(padanan, teks) {
  panel.innerHTML = `<h2>${padanan.length} tempat ditemui</h2><div>Carian: “${teks}”. Tekan nama untuk pergi ke tempat itu.</div><div class="senarai"></div>`;
  const s = panel.querySelector('.senarai');
  const susun = [...padanan].sort((a, b) => a.userData.kod.localeCompare(b.userData.kod, 'ms', { numeric: true }));
  for (const m of susun) {
    const b = document.createElement('button');
    b.textContent = m.userData.kod === 'TANGGA' ? `Tangga (${m.userData.blok}, A${m.userData.aras})` : m.userData.kod;
    b.onclick = () => pilihBilik(m, true);
    s.appendChild(b);
  }
  panel.prepend(butangTutup()); panel.hidden = false; panel.classList.add('ringkas');
}
function paparPanelKecemasan() {
  panel.innerHTML = `<h2>Laluan Kecemasan</h2><div class="kecemasan">Ikut anak panah merah, turun ikut tangga terdekat ke <b>Tempat Berkumpul (${TEMPAT_BERKUMPUL.nama})</b> – bulatan hijau. Tekan bilik untuk laluan dari bilik itu sahaja.</div>`;
  panel.prepend(butangTutup()); panel.hidden = false;
}

function pilihBilik(m, terbangKe = false) {
  // dari carian/senarai: buka aras bilik itu; dari tekan: buka hanya jika tersorok
  if (terbangKe || !kelihatan(m) || (arasDipilih && m.userData.aras > arasDipilih)) pilihAras(m.userData.lain ? 0 : m.userData.aras);
  sorot(m);
  paparPanelBilik(m);
  if (modKecemasan) binaLaluan();
  if (terbangKe) terbangKeBilik(m);
}

// ---------- Tekan (bukan seret) ----------
const raycaster = new THREE.Raycaster();
let tekanMula = null, jariAktif = 0;
renderer.domElement.addEventListener('pointerdown', (e) => {
  jariAktif++;
  tekanMula = jariAktif === 1 ? { x: e.clientX, y: e.clientY } : null;
});
renderer.domElement.addEventListener('pointercancel', () => { jariAktif = Math.max(0, jariAktif - 1); tekanMula = null; });
renderer.domElement.addEventListener('pointerup', (e) => {
  jariAktif = Math.max(0, jariAktif - 1);
  if (!tekanMula) return;
  const gerak = Math.hypot(e.clientX - tekanMula.x, e.clientY - tekanMula.y);
  tekanMula = null;
  if (gerak >= 6) return;
  const r = renderer.domElement.getBoundingClientRect();
  const p = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(p, camera);
  const kena = raycaster.intersectObjects(bolehTekan, false).find((h) => kelihatan(h.object));
  if (kena) pilihBilik(kena.object); else if (!panel.hidden && bilikDipilih) tutupPanel();
});

// ---------- Carian ----------
const halo = [];
const bahanHaloGaris = new THREE.LineBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true });
const bahanHaloIsi = new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
function kosongkanHalo() { for (const h of halo) h.parent?.remove(h); halo.length = 0; perluRender = true; }
function normal(s) { return String(s).toLowerCase().replace(/\s+/g, ' ').trim(); }
function cari(teks) {
  kosongkanHalo();
  const q = normal(teks);
  if (!q) { if (!bilikDipilih) { panel.hidden = true; if (modKecemasan) paparPanelKecemasan(); } return []; }
  const padanan = bolehTekan.filter((m) => {
    const ud = m.userData;
    return [ud.kod, ud.penuh, labelJenis(ud), PENYELARAS[ud.kod] || ''].some((f) => normal(f).includes(q));
  });
  for (const m of padanan) {
    const g = new THREE.Group();
    const garis = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), bahanHaloGaris);
    garis.scale.setScalar(1.04);
    const isi = new THREE.Mesh(m.geometry, bahanHaloIsi);
    isi.scale.setScalar(1.06);
    g.add(garis, isi); g.renderOrder = 1002; garis.renderOrder = 1002; isi.renderOrder = 1001;
    m.add(g); halo.push(g);
  }
  if (padanan.length === 1) { pilihBilik(padanan[0], true); }
  else if (padanan.length > 1) { sorot(null); pilihAras(0); paparanPenuh(); paparPanelSenarai(padanan, teks); }
  else { sorot(null); panel.innerHTML = `<h2>Tiada padanan</h2><div>Tiada bilik atau jenis bilik bernama “${teks}”.</div>`; panel.prepend(butangTutup()); panel.hidden = false; }
  perluRender = true;
  return padanan;
}
let tundaCari = null;
el('cari').addEventListener('input', (e) => { clearTimeout(tundaCari); tundaCari = setTimeout(() => cari(e.target.value), 350); });
el('cari').addEventListener('keydown', (e) => { if (e.key === 'Enter') { clearTimeout(tundaCari); cari(e.target.value); e.target.blur(); } });
el('cari').addEventListener('search', (e) => { if (!e.target.value) cari(''); });

// ---------- Laluan kecemasan ----------
const kumpulanLaluan = new THREE.Group();
scene.add(kumpulanLaluan);
const bahanLaluan = new THREE.LineBasicMaterial({ color: 0xe53935, depthTest: false, transparent: true, opacity: 0.85 });
const bahanKon = new THREE.MeshBasicMaterial({ color: 0xff1744, depthTest: false, transparent: true });
const geomKon = new THREE.ConeGeometry(0.5, 1.3, 10);
let laluanAktif = [];       // [{ titik:[Vector3], kum:[panjang] , jumlah }]
let konMesh = null;

const titik3 = (x, z, a) => new THREE.Vector3(wx(x), tinggiAras(a) + 0.6, wz(z));
function turunTangga(x, z, aDari) {
  const t = [];
  for (let a = aDari; a > 1; a--) { t.push(titik3(x - 8, z, a), titik3(x + 8, z, a - 0.5)); }
  t.push(titik3(x, z, 1));
  return t;
}
function bahagianBawah(r) { return r.pts.slice(2).map(([x, z, a]) => titik3(x, z, a)); }
function laluanUntuk(ud) {
  const info = infoBlok[ud.blok];
  const calon = LALUAN.filter((r) => infoBlok[r.blok].kumpulan === info.kumpulan && r.aras.includes(ud.aras));
  if (!calon.length) return null;
  calon.sort((a, b) => Math.hypot(a.pts[0][0] - ud.px, a.pts[0][1] - ud.pz) - Math.hypot(b.pts[0][0] - ud.px, b.pts[0][1] - ud.pz));
  const r = calon[0], [sx, sz] = r.pts[0];
  const t = [];
  if (info.jenisBlok === 'deret' && ud.kod !== 'TANGGA') t.push(titik3(ud.px, info.korY, ud.aras), titik3(sx, info.korY, ud.aras));
  else if (ud.kod !== 'TANGGA') t.push(titik3(ud.px, ud.pz, ud.aras));
  t.push(...turunTangga(sx, sz, ud.aras), ...bahagianBawah(r));
  return { r, t };
}
function arahanLaluan(ud) {
  const L = laluanUntuk(ud);
  if (!L) return 'tiada laluan direkodkan untuk tempat ini.';
  const turun = ud.aras > 1 ? `ke tangga terdekat, turun ke Aras 1, ` : '';
  return `ikut anak panah merah ${turun}kemudian terus ke Tempat Berkumpul di ${TEMPAT_BERKUMPUL.nama}.`;
}
function senaraiLaluanPenuh() {
  const hasil = [];
  const hadAras = arasDipilih || maxAras;
  const kumpulan = [...new Set(LALUAN.map((r) => infoBlok[r.blok].kumpulan))];
  for (const k of kumpulan) {
    const rs = LALUAN.filter((r) => infoBlok[r.blok].kumpulan === k);
    const blokK = BLOK.filter((b) => b.kumpulan === k);
    for (let a = 1; a <= hadAras; a++) {
      const ada = rs.filter((r) => r.aras.includes(a)).sort((p, q) => p.pts[0][0] - q.pts[0][0]);
      if (!ada.length || !blokK.length) continue;
      const bilikA = blokK.flatMap((b) => b.aras[a - 1] || []);
      if (!bilikA.length) continue;
      const xmin = Math.min(...bilikA.map((r) => r[1])), xmax = Math.max(...bilikA.map((r) => r[2]));
      const korY = infoBlok[blokK[0].nama].korY;
      ada.forEach((r, i) => {
        const sx = r.pts[0][0], sz = r.pts[0][1];
        const kiri = i === 0 ? xmin : (ada[i - 1].pts[0][0] + sx) / 2;
        const kanan = i === ada.length - 1 ? xmax : (sx + ada[i + 1].pts[0][0]) / 2;
        if (sx - kiri > 5) hasil.push([titik3(kiri, korY, a), titik3(sx, korY, a), titik3(sx, sz, a)]);
        if (kanan - sx > 5) hasil.push([titik3(kanan, korY, a), titik3(sx, korY, a), titik3(sx, sz, a)]);
      });
    }
  }
  for (const r of LALUAN) {
    const atas = Math.min(Math.max(...r.aras), hadAras);
    hasil.push([...turunTangga(r.pts[0][0], r.pts[0][1], atas), ...bahagianBawah(r)]);
  }
  return hasil;
}
function binaLaluan() {
  kumpulanLaluan.clear();
  if (!modKecemasan) { laluanAktif = []; perluRender = true; return; }
  let senarai;
  if (bilikDipilih && !bilikDipilih.userData.lain) { const L = laluanUntuk(bilikDipilih.userData); senarai = L ? [L.t] : []; }
  else senarai = senaraiLaluanPenuh();
  laluanAktif = senarai.map((t) => {
    const kum = [0];
    for (let i = 1; i < t.length; i++) kum.push(kum[i - 1] + t[i].distanceTo(t[i - 1]));
    return { titik: t, kum, jumlah: kum[kum.length - 1] };
  });
  // garis
  const pos = [];
  for (const L of laluanAktif) for (let i = 1; i < L.titik.length; i++) pos.push(...L.titik[i - 1].toArray(), ...L.titik[i].toArray());
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const garis = new THREE.LineSegments(g, bahanLaluan); garis.renderOrder = 998; kumpulanLaluan.add(garis);
  // kon anak panah
  const n = laluanAktif.reduce((s, L) => s + Math.ceil(L.jumlah / JARAK_KON) + 1, 0);
  konMesh = new THREE.InstancedMesh(geomKon, bahanKon, Math.max(1, n));
  konMesh.renderOrder = 999; konMesh.frustumCulled = false;
  kumpulanLaluan.add(konMesh);
  // tempat berkumpul
  const tb = TEMPAT_BERKUMPUL, c = new THREE.Vector3(wx(tb.x), 0.15, wz(tb.y)), r = tb.jejari * SKALA;
  const cincin = new THREE.Mesh(new THREE.RingGeometry(r - 0.8, r, 48), new THREE.MeshBasicMaterial({ color: 0x00c853, side: THREE.DoubleSide }));
  cincin.rotation.x = -Math.PI / 2; cincin.position.copy(c);
  const isi = new THREE.Mesh(new THREE.CircleGeometry(r - 0.8, 48), new THREE.MeshBasicMaterial({ color: 0x00e676, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  isi.rotation.x = -Math.PI / 2; isi.position.copy(c).y += 0.02;
  const papan = sprite('TEMPAT BERKUMPUL', { latar: '#1b8a3a', tinggi: 2.6, tembus: true });
  papan.position.copy(c).y += 7;
  const kaki = kotak(0.2, 6, 0.2, '#ffffff', c.x, 3, c.z, null);
  scene.remove(kaki); kumpulanLaluan.add(cincin, isi, papan, kaki);
  perluRender = true;
}
const JARAK_KON = 2.6;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _atas = new THREE.Vector3(0, 1, 0), _s = new THREE.Vector3(1, 1, 1);
function kemasKon(masa) {
  if (!konMesh) return;
  const offset = (masa * 0.004) % JARAK_KON;
  let i = 0;
  for (const L of laluanAktif) {
    let seg = 1;
    for (let s = offset; s < L.jumlah; s += JARAK_KON) {
      while (seg < L.kum.length - 1 && L.kum[seg] < s) seg++;
      const a = L.titik[seg - 1], b = L.titik[seg];
      const t = (s - L.kum[seg - 1]) / Math.max(1e-6, L.kum[seg] - L.kum[seg - 1]);
      _v.subVectors(b, a).normalize(); _q.setFromUnitVectors(_atas, _v);
      _m.compose(a.clone().lerp(b, t), _q, _s); konMesh.setMatrixAt(i++, _m);
    }
  }
  _m.makeScale(0, 0, 0);
  for (; i < konMesh.count; i++) konMesh.setMatrixAt(i, _m);
  konMesh.instanceMatrix.needsUpdate = true;
}
el('kecemasan').onclick = () => {
  modKecemasan = !modKecemasan;
  el('kecemasan').classList.toggle('aktif', modKecemasan);
  el('kecemasan').textContent = modKecemasan ? 'Tutup Laluan Kecemasan' : 'Laluan Kecemasan';
  binaLaluan();
  if (modKecemasan) { if (bilikDipilih) paparPanelBilik(bilikDipilih); else { paparPanelKecemasan(); } }
  else if (bilikDipilih) paparPanelBilik(bilikDipilih); else panel.hidden = true;
};

// ---------- Butang lain ----------
el('penuh').onclick = () => { pilihAras(0); paparanPenuh(); };
{
  const p = el('petunjuk');
  p.innerHTML = Object.values(KATEGORI).map((k) => `<div><i style="background:${k.warna}"></i>${k.label}</div>`).join('');
  el('petunjukBtn').onclick = () => { p.hidden = !p.hidden; };
}

// ---------- Saiz & gelung render ----------
function ubahSaiz() {
  const w = bekas.clientWidth, h = bekas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
  perluRender = true;
}
new ResizeObserver(ubahSaiz).observe(bekas);
ubahSaiz();
pilihAras(0);
paparanPenuh(false);
el('muat').hidden = true;

let rafId = null;
function gelung(masa) {
  rafId = requestAnimationFrame(gelung);
  if (sasaranAnim.aktif) {
    const t = Math.min(1, (masa - sasaranAnim.mula) / sasaranAnim.masa), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    controls.target.lerpVectors(sasaranAnim.t0, sasaranAnim.t1, e);
    camera.position.lerpVectors(sasaranAnim.p0, sasaranAnim.p1, e);
    if (t >= 1) sasaranAnim.aktif = false;
    perluRender = true;
  }
  const berubah = controls.update();
  if (halo.length) { const o = 0.55 + 0.45 * Math.sin(masa * 0.006); bahanHaloGaris.opacity = o; bahanHaloIsi.opacity = 0.08 + 0.18 * o; perluRender = true; }
  if (modKecemasan) { kemasKon(masa); perluRender = true; }
  if (berubah || perluRender) { renderer.render(scene, camera); perluRender = false; }
}
rafId = requestAnimationFrame(gelung);
// Henti render bila halaman tersorok (jimat bateri)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
  else if (!rafId) { perluRender = true; rafId = requestAnimationFrame(gelung); }
});

// Untuk ujian automatik
window.__pelan = {
  bilanganBilik: () => bolehTekan.length,
  cari, pilihAras,
  muatSkrin() {
    const titik = [];
    for (const p of [...sudutKotak(kotakTapak), ...sudutKotak(kotakBangunan)]) titik.push(p.project(camera));
    return titik.every((v) => Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1);
  },
  hujungLaluan() { return laluanAktif.map((L) => L.titik[L.titik.length - 1].toArray().map((n) => +n.toFixed(1))); },
  sasaranBerkumpul: () => [wx(TEMPAT_BERKUMPUL.x), wz(TEMPAT_BERKUMPUL.y)],
  pilihKod(kod) { const m = bolehTekan.find((b) => b.userData.kod === kod); if (m) pilihBilik(m, true); return !!m; },
};
