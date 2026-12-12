import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../backend/.env') });

async function seed() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'sarpras_db'
  });

  console.log('🌱 Connected to sarpras_db, beginning enrichment...');

  const passwordHash = '$2a$10$7R0Z4O2n9f2C/W8L1v.1s.K7vF9D5E7P3H6A9Q1R4T8Y2U5I7O0P.';

  // 1. Enrich Users
  const users = [
    [1, 'admin', 'admin@sarpras.ac.id', passwordHash, 'Ahmad Fadhil, S.Kom', 'admin', 'Bagian Sarana & Prasarana', '081234567890'],
    [2, 'staff_sarpras', 'staff@sarpras.ac.id', passwordHash, 'Siti Nurhaliza, A.Md', 'staff', 'Pengelola Inventaris', '081298765432'],
    [3, 'dosen_eko', 'eko@univ.ac.id', passwordHash, 'Dr. Eko Prasetyo, M.T', 'user', 'Teknik Informatika', '081345678901'],
    [4, 'mhs_budi', 'budi@student.univ.ac.id', passwordHash, 'Budi Pratama', 'user', 'Himpunan Mahasiswa TI', '081387654321'],
    [5, 'staff_bambang', 'bambang@sarpras.ac.id', passwordHash, 'Bambang Hermanto, S.T', 'staff', 'Unit Pemeliharaan Fasilitas', '081233445566'],
    [6, 'dosen_ani', 'ani.yudhoyono@univ.ac.id', passwordHash, 'Dr. Ani Suryani, M.Sc', 'user', 'Sistem Informasi', '081299887766'],
    [7, 'mhs_cynthia', 'cynthia@student.univ.ac.id', passwordHash, 'Cynthia Bella', 'user', 'BEM Universitas', '081377889900'],
    [8, 'dosen_surya', 'surya.saputra@univ.ac.id', passwordHash, 'Surya Saputra, Ph.D', 'user', 'Teknik Elektro', '081311223344']
  ];

  for (const u of users) {
    await conn.query(`
      INSERT INTO users (id, username, email, password_hash, full_name, role, department, phone)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        email = VALUES(email),
        full_name = VALUES(full_name),
        role = VALUES(role),
        department = VALUES(department),
        phone = VALUES(phone)
    `, u);
  }
  console.log('✅ Users populated (8 accounts)');

  // 2. Enrich Categories
  const categories = [
    [1, 'Peralatan Elektronik & IT', 'sarana', 'Komputer, proyektor, printer, audio, dan periferal multimedia', 'Monitor'],
    [2, 'Furniture & Mebel Kantor', 'sarana', 'Meja kerja, kursi ergonomis, lemari berkas, whiteboard', 'Armchair'],
    [3, 'Kendaraan Operasional', 'sarana', 'Mobil dinas, minibus kampus, motor operasional kurir', 'Car'],
    [4, 'Alat Laboratorium & Riset', 'sarana', 'Mikroskop digital, oscilloskop, perangkat IoT, robotika', 'Cpu'],
    [5, 'Ruang Perkuliahan & Lab', 'prasarana', 'Ruang kelas multimedia, laboratorium komputer, studio riset', 'Building2'],
    [6, 'Fasilitas Aula & Olahraga', 'prasarana', 'Auditorium utama, aula serbaguna, lapangan futsal/basket', 'Landmark'],
    [7, 'Studio Multimedia & Broadcast', 'prasarana', 'Studio rekaman podcast, editing video, greenscreen', 'Video'],
    [8, 'Perangkat Jaringan Enterprise', 'sarana', 'Switch, router core, access point WiFi-6, server rack', 'Network']
  ];

  for (const c of categories) {
    await conn.query(`
      INSERT INTO categories (id, name, type, description, icon)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE name = VALUES(name), type = VALUES(type), description = VALUES(description), icon = VALUES(icon)
    `, c);
  }
  console.log('✅ Categories populated (8 categories)');

  // 3. Enrich Locations
  const locations = [
    [1, 'Laboratorium Rekayasa Perangkat Lunak', 'Gedung Rektorat Baru', 'Lantai 3', 45, 'Ir. Hendra Wijaya', 'Lab komputer spesifikasi workstation dengan koneksi Gigabit'],
    [2, 'Auditorium Graha Widya Husada', 'Gedung Utama', 'Lantai 1', 500, 'Drs. Supriyanto', 'Aula serbaguna dengan panggung pertunjukan, sound system line-array & videotron'],
    [3, 'Ruang Rapat Senat Utama', 'Gedung Rektorat Baru', 'Lantai 2', 30, 'Rina Marlina, S.T', 'Ruang rapat VIP dengan smart board 86 inch dan hybrid conference system'],
    [4, 'Laboratorium Jaringan & Keamanan Siber', 'Gedung Sains & Teknologi', 'Lantai 2', 40, 'Bambang Kusumo, M.Kom', 'Lab rak server Cisco, router manageable, switch enterprise'],
    [5, 'Gudang Pusat Sarana & Logistik', 'Gedung Penunjang', 'Lantai 1', 0, 'Siti Nurhaliza, A.Md', 'Penyimpanan cadangan unit inventaris, suku cadang, dan perbaikan'],
    [6, 'Pool Kendaraan Kampus', 'Area Parkir Timur', 'Lantai Dasar', 20, 'Kurniawan Pratama', 'Area parkir terpadu kendaraan operasional kampus'],
    [7, 'Studio Broadcast & Podcast', 'Gedung Multimedia', 'Lantai 2', 15, 'Andi Setiawan, S.Sn', 'Ruang kedap suara berstandar broadcast dengan acoustic panel'],
    [8, 'Laboratorium Robotika & Artificial Intelligence', 'Gedung Riset Terpadu', 'Lantai 4', 35, 'Dr. Ir. Wahyu Widodo', 'Fasilitas riset kecerdasan buatan, drone, dan kit mikrokontroler']
  ];

  for (const l of locations) {
    await conn.query(`
      INSERT INTO locations (id, name, building, floor, capacity, pic_name, description)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE name = VALUES(name), building = VALUES(building), floor = VALUES(floor), capacity = VALUES(capacity), pic_name = VALUES(pic_name), description = VALUES(description)
    `, l);
  }
  console.log('✅ Locations populated (8 locations)');

  // 4. Enrich Assets (20 Assets)
  const assets = [
    // Existing 8
    [1, 'AST-ELK-001', 'Proyektor Epson EB-2250U 5000 Lumens', 1, 1, 'sarana', 'baik', 'tersedia', 4, 3, 'Unit', '2024-03-15', 18500000.00, 'Epson', 'Resolusi WUXGA Full HD, HDMI 2x, VGA, Wireless Display, Brightness 5000 ANSI Lumens', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-001'],
    [2, 'AST-ELK-002', 'Workstation PC ASUS ExpertCenter D7', 1, 1, 'sarana', 'baik', 'tersedia', 25, 25, 'Unit', '2024-06-10', 22000000.00, 'ASUS', 'Intel Core i7-14700, 32GB DDR5 RAM, 1TB NVMe Gen4, NVIDIA RTX 4060 8GB, Dual IPS 27 inch 144Hz', 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-002'],
    [3, 'AST-ELK-003', 'Sony Wireless Microphone Set UWP-D21', 1, 2, 'sarana', 'baik', 'dipinjam', 3, 2, 'Set', '2023-11-20', 8900000.00, 'Sony', 'UHF Diversity Wireless, 1x Bodypack Transmitter, 1x Portable Receiver, Omni Lavalier Mic', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-003'],
    [4, 'AST-ELK-004', 'Kamera Mirrorless Sony Alpha A7 IV Kit 28-70mm', 1, 3, 'sarana', 'baik', 'tersedia', 2, 2, 'Unit', '2024-01-18', 35000000.00, 'Sony', 'Full-Frame 33MP Exmor R Sensor, 4K 60p 10-bit Video, Real-Time Eye AF, 2x Slot SD UHS-II', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-004'],
    [5, 'AST-ELK-005', 'Cisco Catalyst Switch 2960-X 48 Port Gigabit', 8, 4, 'sarana', 'rusak_ringan', 'dalam_perbaikan', 2, 0, 'Unit', '2022-08-12', 15400000.00, 'Cisco', '48x 10/100/1000 Gigabit Ports, 4x SFP Uplink, PoE+ Support, Port 12-16 mengalami intermiten', 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-005'],
    [6, 'AST-FNT-001', 'Kursi Kerja Ergonomis Ergohuman Gen2 Elite', 2, 3, 'sarana', 'baik', 'tersedia', 15, 15, 'Unit', '2024-02-05', 4200000.00, 'Ergohuman', 'Mesh Breathable 3D Lumbar Support, Adjustable Armrest 4D, Aluminium Base, Hydraulic Class 4', 'https://images.unsplash.com/photo-1580481077195-7385f50d8830?w=600&auto=format&fit=crop&q=80', 'QR-AST-FNT-001'],
    [7, 'AST-KND-001', 'Toyota HiAce Premio Luxury Minibus 2024', 3, 6, 'sarana', 'baik', 'tersedia', 1, 1, 'Unit', '2024-05-10', 650000000.00, 'Toyota', 'Mesin 2.8L Diesel Turbo, Transmisi Otomatis, 11 Captain Seats, Nomor Polisi B 1945 UGM', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80', 'QR-AST-KND-001'],
    [8, 'AST-PRS-001', 'Auditorium Graha Widya Husada Lantai 1', 6, 2, 'prasarana', 'baik', 'tersedia', 1, 1, 'Ruang', '2020-01-01', 2500000000.00, 'Universitas', 'Kapasitas 500 kursi, Full AC Central, Sound System Dynacord, Videotron P2.5 Indoor 6x3m', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80', 'QR-AST-PRS-001'],
    // Additional 12 New Assets
    [9, 'AST-ELK-006', 'Laptop Dell XPS 15 9530 OLED Touch', 1, 1, 'sarana', 'baik', 'tersedia', 8, 8, 'Unit', '2024-04-10', 32500000.00, 'Dell', 'Intel Core i9-13900H, 32GB RAM, 1TB SSD NVMe, NVIDIA RTX 4070 8GB, Layar 3.5K OLED Touch', 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-006'],
    [10, 'AST-ELK-007', 'Apple MacBook Pro 16 M3 Max', 1, 7, 'sarana', 'baik', 'tersedia', 5, 4, 'Unit', '2024-02-20', 54000000.00, 'Apple', 'Apple M3 Max 16-Core CPU, 40-Core GPU, 48GB Unified Memory, 1TB SSD, Liquid Retina XDR', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-007'],
    [11, 'AST-AUD-001', 'Shure SM7B Vocal Studio Microphone Kit', 1, 7, 'sarana', 'baik', 'tersedia', 4, 3, 'Set', '2023-09-15', 7800000.00, 'Shure', 'Cardioid Dynamic Vocal Microphone with Cloudlifter CL-1 & Boom Arm Rode PSA1+', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80', 'QR-AST-AUD-001'],
    [12, 'AST-LAB-001', 'Mikroskop Digital Trinokuler Olympus CX23', 4, 8, 'sarana', 'baik', 'tersedia', 6, 6, 'Unit', '2023-08-10', 28000000.00, 'Olympus', 'Optical System Plan Achromat 4x 10x 40x 100x Oil, Kamera HDMI 4K 16MP Real-Time Live Feed', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80', 'QR-AST-LAB-001'],
    [13, 'AST-LAB-002', '3D Printer Industri Bambu Lab X1-Carbon Combo', 4, 8, 'sarana', 'baik', 'tersedia', 3, 3, 'Unit', '2024-01-25', 26500000.00, 'Bambu Lab', 'Dual Auto Bed Leveling, AI Lidar, Chamber Heated, Multi-Color AMS 4 Filamen, Speed 500mm/s', 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80', 'QR-AST-LAB-002'],
    [14, 'AST-LAB-003', 'Oscilloskop Digital Rigol DS1054Z 4-Channel', 4, 8, 'sarana', 'rusak_ringan', 'dalam_perbaikan', 4, 0, 'Unit', '2022-11-05', 7200000.00, 'Rigol', '50 MHz Bandwidth (Upgradable 100MHz), 4 Analog Channels, 1 GSa/s Real-time Sample Rate', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80', 'QR-AST-LAB-003'],
    [15, 'AST-NET-001', 'Ubiquiti UniFi Dream Machine Pro & Switch PoE 24', 8, 4, 'sarana', 'baik', 'tersedia', 2, 2, 'Set', '2023-12-01', 19800000.00, 'Ubiquiti', 'Enterprise Security Gateway & Network Appliance, 10G SFP+, Dual WAN, UniFi Protect NVR', 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80', 'QR-AST-NET-001'],
    [16, 'AST-FNT-002', 'Smart Interactive Whiteboard Samsung Flip Pro 75"', 2, 3, 'sarana', 'baik', 'tersedia', 2, 2, 'Unit', '2024-03-30', 48000000.00, 'Samsung', 'Layar 4K UHD 75 Inch Interactive Touch, 2048 Titik Tekanan Pen, Wireless Screen Mirroring', 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80', 'QR-AST-FNT-002'],
    [17, 'AST-KND-002', 'Motor Operasional Honda PCX 160 CBS', 3, 6, 'sarana', 'baik', 'tersedia', 3, 3, 'Unit', '2024-01-10', 33500000.00, 'Honda', 'Mesin 160cc eSP+, Idling Stop System, Kapasitas Bagasi 30 Liter, Nopol B 4521 SAR', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80', 'QR-AST-KND-002'],
    [18, 'AST-PRS-002', 'Studio Broadcast & Podcast Terpadu Lt. 2', 7, 7, 'prasarana', 'baik', 'tersedia', 1, 1, 'Ruang', '2023-05-01', 450000000.00, 'Universitas', 'Ruang kedap suara standar broadcast akustik -45dB, Blackmagic ATEM Mini Pro, Lighting DMX', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=80', 'QR-AST-PRS-002'],
    [19, 'AST-PRS-003', 'Laboratorium Robotika & Artificial Intelligence', 5, 8, 'prasarana', 'baik', 'tersedia', 1, 1, 'Ruang', '2023-01-15', 780000000.00, 'Universitas', 'Kapasitas 35 mahasiswa, Meja ESD Anti-Statik, 10 Workstation GPU CUDA, Lintasan Uji Robot', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80', 'QR-AST-PRS-003'],
    [20, 'AST-ELK-008', 'Drone DJI Inspire 3 Cinema 8K Combo', 1, 7, 'sarana', 'baik', 'tersedia', 1, 1, 'Unit', '2024-06-01', 195000000.00, 'DJI', 'Full-Frame 8K/75fps ProRes RAW & CinemaDNG, Dual-Native ISO, RTK Centimeter-Level Positioning', 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80', 'QR-AST-ELK-008']
  ];

  for (const a of assets) {
    await conn.query(`
      INSERT INTO assets (
        id, asset_code, name, category_id, location_id, asset_type,
        condition_status, availability_status, quantity, available_quantity, unit,
        acquisition_date, price, brand, specification, image_url, qr_code
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        name = VALUES(name),
        category_id = VALUES(category_id),
        location_id = VALUES(location_id),
        asset_type = VALUES(asset_type),
        condition_status = VALUES(condition_status),
        availability_status = VALUES(availability_status),
        quantity = VALUES(quantity),
        available_quantity = VALUES(available_quantity),
        unit = VALUES(unit),
        price = VALUES(price),
        brand = VALUES(brand),
        specification = VALUES(specification),
        image_url = VALUES(image_url),
        qr_code = VALUES(qr_code)
    `, a);
  }
  console.log('✅ Assets populated (20 assets)');

  // 5. Enrich Loans (10 Loans across multiple statuses)
  const loans = [
    [1, 'PINJAM-202610-001', 3, 1, 1, '2026-10-07 08:00:00', '2026-10-07 16:00:00', null, 'Kuliah Umum dan Seminar Industri AI Nasional', 'approved', 1, null, 'Disetujui. Harap mengambil kabel HDMI ekstra di loker sarpras.'],
    [2, 'PINJAM-202610-002', 4, 3, 1, '2026-10-05 09:00:00', '2026-10-08 17:00:00', null, 'Dokumentasi & Live Streaming Pelantikan Ormawa Kampus', 'active', 1, null, 'Peralatan telah diserahterimakan dalam kondisi bersih dan baterai terisi penuh.'],
    [3, 'PINJAM-202610-003', 4, 4, 1, '2026-10-09 10:00:00', '2026-10-10 18:00:00', null, 'Perekaman Video Teaser Dies Natalis Fakultas', 'pending', null, null, 'Menunggu verifikasi jadwal ketersediaan kru.'],
    [4, 'PINJAM-202609-020', 3, 1, 1, '2026-09-28 08:00:00', '2026-09-28 17:00:00', '2026-09-28 16:45:00', 'Ujian Akhir Praktikum Pemrograman Komputer', 'returned', 1, null, 'Telah dikembalikan tepat waktu, semua aksesoris lengkap.'],
    [5, 'PINJAM-202610-004', 6, 10, 1, '2026-10-06 09:00:00', '2026-10-08 15:00:00', null, 'Workshop Machine Learning & Deep Learning Summit', 'active', 1, null, 'MacBook dipinjamkan untuk pemateri keynote workshop.'],
    [6, 'PINJAM-202610-005', 7, 11, 1, '2026-10-08 13:00:00', '2026-10-08 17:00:00', null, 'Produksi Podcast Episode 12 BEM Bersuara', 'approved', 2, null, 'Disetujui penggunaan Studio & Mic Shure SM7B.'],
    [7, 'PINJAM-202610-006', 8, 20, 1, '2026-10-11 08:00:00', '2026-10-11 14:00:00', null, 'Pemetaan Udara Lahan Kampus 2 dengan Drone 8K', 'pending', null, null, 'Perlu lampiran surat izin penerbangan area kampus.'],
    [8, 'PINJAM-202609-015', 4, 9, 1, '2026-09-20 09:00:00', '2026-09-21 16:00:00', '2026-09-21 15:30:00', 'Hackathon Nasional Pengembangan Web App', 'returned', 1, null, 'Laptop dikembalikan dalam kondisi prima dan data sudah dibersihkan.'],
    [9, 'PINJAM-202610-007', 7, 7, 1, '2026-10-04 07:00:00', '2026-10-04 18:00:00', null, 'Kunjungan Studi Banding Mahasiswa ke Bandung', 'rejected', 1, 'Jadwal operasional bentrok dengan agenda dinas Rektorat.', 'Mohon ajukan di minggu berikutnya.'],
    [10, 'PINJAM-202609-022', 3, 3, 1, '2026-09-29 08:00:00', '2026-09-30 17:00:00', '2026-09-30 16:15:00', 'Seminar Akreditasi Program Studi Informatika', 'returned', 2, null, 'Mikrofon berfungsi normal tanpa kendala.']
  ];

  for (const lo of loans) {
    await conn.query(`
      INSERT INTO loans (
        id, loan_code, user_id, asset_id, quantity_borrowed,
        borrow_date, expected_return_date, actual_return_date,
        purpose, status, approved_by, rejection_reason, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        status = VALUES(status),
        approved_by = VALUES(approved_by),
        rejection_reason = VALUES(rejection_reason),
        notes = VALUES(notes),
        actual_return_date = VALUES(actual_return_date)
    `, lo);
  }
  console.log('✅ Loans populated (10 loans)');

  // 6. Enrich Returns
  const returns = [
    [1, 4, '2026-09-28 16:45:00', 'baik', 0.00, 2, 'Kondisi proyektor berfungsi normal, lensa bersih, tas unit lengkap.'],
    [2, 8, '2026-09-21 15:30:00', 'baik', 0.00, 2, 'Laptop Dell XPS unit lengkap dengan charger 130W USB-C dan sleeve case.'],
    [3, 10, '2026-09-30 16:15:00', 'baik', 0.00, 5, 'Mic Sony dikembalikan dengan baterai AA cadangan dan pouch original.']
  ];

  for (const r of returns) {
    await conn.query(`
      INSERT INTO asset_returns (
        id, loan_id, return_date, condition_on_return, fine_amount, verified_by, inspection_notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        condition_on_return = VALUES(condition_on_return),
        fine_amount = VALUES(fine_amount),
        inspection_notes = VALUES(inspection_notes)
    `, r);
  }
  console.log('✅ Asset Returns populated (3 records)');

  // 7. Enrich Maintenance
  const maintenance = [
    [1, 'TCK-202610-001', 5, 2, 'Port ethernet 12 s/d 16 mengalami blinking error dan packet loss tinggi saat beban trafik meningkat.', 'perbaikan_ringan', 'proses', 750000.00, 'CV. Solusi Jaringan Mandiri', '2026-10-04', 'Teknisi sedang melakukan diagnosa IC PHY Gigabit.'],
    [2, 'TCK-202610-002', 14, 5, 'Channel 3 osiloskop mengalami noise offset tegangan 150mV saat probe dikalibrasi.', 'kalibrasi', 'antrean', 450000.00, 'Lab Kalibrasi Elektro Nasional', '2026-10-06', 'Menunggu giliran penjemputan alat oleh kurir resmi lab.'],
    [3, 'TCK-202609-012', 1, 2, 'Penggantian lampu modul proyektor (lamp life warning 4500 jam terlampaui).', 'perawatan_rutin', 'selesai', 1200000.00, 'Service Center Epson Authorized', '2026-09-15', 'Modul lampu baru telah dipasang dan filter udara dibersihkan.']
  ];

  for (const m of maintenance) {
    await conn.query(`
      INSERT INTO maintenance_records (
        id, ticket_code, asset_id, reported_by, issue_description,
        maintenance_type, status, cost, technician_name, start_date, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        status = VALUES(status),
        cost = VALUES(cost),
        technician_name = VALUES(technician_name),
        notes = VALUES(notes)
    `, m);
  }
  console.log('✅ Maintenance records populated (3 records)');

  // 8. Enrich Activity Logs
  const activities = [
    [1, 'LOGIN', 'Admin Ahmad Fadhil berhasil login ke sistem', '127.0.0.1'],
    [1, 'APPROVE_LOAN', 'Menyetujui peminjaman Proyektor Epson (PINJAM-202610-001)', '127.0.0.1'],
    [2, 'ADD_MAINTENANCE', 'Membuka tiket perbaikan Cisco Switch (TCK-202610-001)', '127.0.0.1'],
    [2, 'PROCESS_RETURN', 'Memverifikasi pengembalian Proyektor EB-2250U kondisi baik', '127.0.0.1'],
    [1, 'ADD_ASSET', 'Menambahkan aset baru Drone DJI Inspire 3 Cinema 8K', '127.0.0.1'],
    [5, 'UPDATE_MAINTENANCE', 'Memperbarui status tiket TCK-202610-001 menjadi proses', '127.0.0.1']
  ];

  for (const act of activities) {
    await conn.query(`
      INSERT INTO activity_logs (user_id, action, details, ip_address)
      VALUES (?, ?, ?, ?)
    `, act);
  }
  console.log('✅ Activity logs populated');

  await conn.end();
  console.log('🎉 Database sarpras_db enrichment completed successfully!');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
