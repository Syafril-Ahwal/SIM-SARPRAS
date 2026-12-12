import {
  FlaskConical,
  Laptop,
  Monitor,
  Projector,
  Camera,
  Mic,
  Volume2,
  Printer,
  Network,
  Armchair,
  Car,
  Bike,
  Plane,
  Building2,
  Microscope,
  Cpu,
  Presentation,
  Wind,
  Box,
} from 'lucide-react';

const ASSET_VISUAL_RULES = [
  {
    keywords: ['gelas', 'kimia', 'beaker', 'tabung', 'pipet', 'labu', 'reagen', 'erlenmeyer'],
    url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=80',
    icon: FlaskConical,
    gradient: 'from-cyan-500 to-teal-600',
  },
  {
    keywords: ['mikroskop', 'microscope', 'biologi'],
    url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80',
    icon: Microscope,
    gradient: 'from-emerald-500 to-cyan-600',
  },
  {
    keywords: ['oscilloskop', 'osiloskop', 'multimeter', 'kalibrasi', 'elektronika'],
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
    icon: Cpu,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    keywords: ['3d printer', '3d-printer', 'filamen', 'bambu lab'],
    url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80',
    icon: Printer,
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    keywords: ['printer', 'scanner', 'cetak'],
    url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&auto=format&fit=crop&q=80',
    icon: Printer,
    gradient: 'from-slate-600 to-indigo-600',
  },
  {
    keywords: ['proyektor', 'projector', 'infocus'],
    url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80',
    icon: Projector,
    gradient: 'from-indigo-500 to-blue-600',
  },
  {
    keywords: ['macbook', 'apple'],
    url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    icon: Laptop,
    gradient: 'from-slate-700 to-indigo-700',
  },
  {
    keywords: ['laptop', 'notebook', 'ultrabook', 'thinkpad', 'asus', 'acer', 'lenovo', 'dell'],
    url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
    icon: Laptop,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    keywords: ['pc', 'komputer', 'workstation', 'desktop', 'cpu', 'monitor'],
    url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80',
    icon: Monitor,
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    keywords: ['kamera', 'camera', 'dslr', 'mirrorless', 'lensa'],
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80',
    icon: Camera,
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    keywords: ['mic', 'mikrofon', 'microphone', 'shure'],
    url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
    icon: Mic,
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    keywords: ['speaker', 'sound', 'audio', 'salon', 'amplifier', 'mixer'],
    url: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
    icon: Volume2,
    gradient: 'from-fuchsia-500 to-indigo-600',
  },
  {
    keywords: ['drone', 'uav', 'quadcopter', 'dji'],
    url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80',
    icon: Plane,
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    keywords: ['switch', 'router', 'mikrotik', 'cisco', 'ubiquiti', 'unifi', 'wifi', 'server', 'rack', 'jaringan', 'modem'],
    url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
    icon: Network,
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    keywords: ['kursi', 'chair', 'sofa', 'bangku'],
    url: 'https://images.unsplash.com/photo-1580481077195-7385f50d8830?w=600&auto=format&fit=crop&q=80',
    icon: Armchair,
    gradient: 'from-amber-500 to-rose-500',
  },
  {
    keywords: ['meja', 'desk', 'lemari', 'rak', 'kabinet', 'mebel', 'furniture'],
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80',
    icon: Armchair,
    gradient: 'from-orange-500 to-amber-600',
  },
  {
    keywords: ['whiteboard', 'papan tulis', 'smartboard', 'smart board', 'flip'],
    url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    icon: Presentation,
    gradient: 'from-indigo-500 to-cyan-600',
  },
  {
    keywords: ['motor', 'sepeda motor', 'pcx', 'vario', 'beat', 'nmax'],
    url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80',
    icon: Bike,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    keywords: ['mobil', 'minibus', 'bus', 'hiace', 'avanza', 'innova', 'kendaraan'],
    url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
    icon: Car,
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    keywords: ['ac ', 'air conditioner', 'pendingin', 'kipas'],
    url: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
    icon: Wind,
    gradient: 'from-cyan-400 to-sky-600',
  },
  {
    keywords: ['studio', 'podcast', 'broadcast'],
    url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=80',
    icon: Mic,
    gradient: 'from-purple-600 to-indigo-700',
  },
  {
    keywords: ['auditorium', 'aula', 'ballroom', 'gedung'],
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80',
    icon: Building2,
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    keywords: ['robotika', 'robot', 'ai ', 'kecerdasan'],
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80',
    icon: Cpu,
    gradient: 'from-brand-600 to-cyan-600',
  },
  {
    keywords: ['ruang', 'kelas', 'lab', 'laboratorium', 'rapat'],
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80',
    icon: Building2,
    gradient: 'from-sky-500 to-indigo-600',
  },
];

export function resolveAssetVisual({ name = '', asset_type = 'sarana', category_id } = {}) {
  const haystack = ` ${String(name).toLowerCase()} `;
  for (const rule of ASSET_VISUAL_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule;
    }
  }

  if (asset_type === 'prasarana') {
    return {
      url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80',
      icon: Building2,
      gradient: 'from-blue-500 to-indigo-600',
    };
  }

  switch (Number(category_id)) {
    case 2:
      return {
        url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80',
        icon: Armchair,
        gradient: 'from-amber-500 to-orange-600',
      };
    case 3:
      return {
        url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
        icon: Car,
        gradient: 'from-blue-600 to-indigo-700',
      };
    case 4:
      return {
        url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=80',
        icon: FlaskConical,
        gradient: 'from-cyan-500 to-teal-600',
      };
    case 8:
      return {
        url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
        icon: Network,
        gradient: 'from-blue-600 to-cyan-600',
      };
    default:
      return {
        url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80',
        icon: Box,
        gradient: 'from-brand-500 to-indigo-600',
      };
  }
}
