/**
 * Maps asset name, category, or type to a verified matching image URL
 * so newly created assets without a custom image URL automatically display
 * a relevant photo in the UI and database.
 */
const KEYWORD_IMAGE_RULES = [
  {
    keywords: ['gelas', 'kimia', 'beaker', 'tabung', 'pipet', 'labu', 'reagen', 'erlenmeyer'],
    url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['mikroskop', 'microscope', 'biologi'],
    url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['oscilloskop', 'osiloskop', 'multimeter', 'kalibrasi', 'elektronika'],
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['3d printer', '3d-printer', 'filamen', 'bambu lab'],
    url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['printer', 'scanner', 'cetak', 'epson l', 'canon pixma'],
    url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['proyektor', 'projector', 'infocus', 'lcd proyektor'],
    url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['macbook', 'apple'],
    url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['laptop', 'notebook', 'ultrabook', 'thinkpad', 'asus', 'acer', 'lenovo', 'dell'],
    url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['pc', 'komputer', 'workstation', 'desktop', 'cpu', 'monitor'],
    url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['kamera', 'camera', 'dslr', 'mirrorless', 'lensa', 'tripod'],
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['mic', 'mikrofon', 'microphone', 'shure', 'wireless mic'],
    url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['speaker', 'sound', 'audio', 'salon', 'amplifier', 'mixer'],
    url: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['drone', 'uav', 'quadcopter', 'dji'],
    url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['switch', 'router', 'mikrotik', 'cisco', 'ubiquiti', 'unifi', 'wifi', 'server', 'rack', 'jaringan', 'modem'],
    url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['kursi', 'chair', 'sofa', 'bangku'],
    url: 'https://images.unsplash.com/photo-1580481077195-7385f50d8830?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['meja', 'desk', 'lemari', 'rak', 'kabinet', 'mebel', 'furniture'],
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['whiteboard', 'papan tulis', 'smartboard', 'smart board', 'flip'],
    url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['motor', 'sepeda motor', 'pcx', 'vario', 'beat', 'nmax'],
    url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['mobil', 'minibus', 'bus', 'hiace', 'avanza', 'innova', 'kendaraan'],
    url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['ac ', 'air conditioner', 'pendingin', 'kipas'],
    url: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['studio', 'podcast', 'broadcast'],
    url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['auditorium', 'aula', 'ballroom', 'gedung'],
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['robotika', 'robot', 'ai ', 'kecerdasan'],
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['ruang', 'kelas', 'lab', 'laboratorium', 'rapat'],
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80',
  },
];

export function matchAssetImageUrl({ name = '', asset_type = 'sarana', category_id } = {}) {
  const haystack = ` ${String(name).toLowerCase()} `;
  for (const rule of KEYWORD_IMAGE_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule.url;
    }
  }

  // Fallback by category_id or asset_type
  if (asset_type === 'prasarana') {
    return 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80';
  }
  switch (Number(category_id)) {
    case 2: // Furniture
      return 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80';
    case 3: // Kendaraan
      return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80';
    case 4: // Lab & Riset
      return 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=80';
    case 8: // Jaringan
      return 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80';
    default:
      return 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80';
  }
}
