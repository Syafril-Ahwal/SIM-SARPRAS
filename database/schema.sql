-- ========================================================
-- SISTEM MANAJEMEN SARANA DAN PRASARANA (ASSET MANAGEMENT)
-- DATABASE SCHEMA
-- ========================================================

CREATE DATABASE IF NOT EXISTS sarpras_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sarpras_db;

-- 1. TABEL PENGGUNA (USERS)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'staff', 'user', 'peminjam') DEFAULT 'user',
    department VARCHAR(100) DEFAULT 'Umum',
    phone VARCHAR(20) DEFAULT NULL,
    avatar_url VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_role (role),
    INDEX idx_user_username (username)
) ENGINE=InnoDB;

-- 2. TABEL KATEGORI (CATEGORIES)
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type ENUM('sarana', 'prasarana') NOT NULL DEFAULT 'sarana',
    description TEXT,
    icon VARCHAR(50) DEFAULT 'Folder',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category_type (type)
) ENGINE=InnoDB;

-- 3. TABEL LOKASI / RUANGAN (LOCATIONS)
CREATE TABLE IF NOT EXISTS locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    building VARCHAR(100) NOT NULL,
    floor VARCHAR(20) DEFAULT '1',
    capacity INT DEFAULT 0,
    pic_name VARCHAR(100) DEFAULT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_location_building (building)
) ENGINE=InnoDB;

-- 4. TABEL SARANA & PRASARANA (ASSETS)
CREATE TABLE IF NOT EXISTS assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asset_code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    category_id INT NOT NULL,
    location_id INT NOT NULL,
    asset_type ENUM('sarana', 'prasarana') NOT NULL DEFAULT 'sarana',
    condition_status ENUM('baik', 'rusak_ringan', 'rusak_berat') NOT NULL DEFAULT 'baik',
    availability_status ENUM('tersedia', 'dipinjam', 'dalam_perbaikan', 'disposisi') NOT NULL DEFAULT 'tersedia',
    quantity INT NOT NULL DEFAULT 1,
    available_quantity INT NOT NULL DEFAULT 1,
    unit VARCHAR(30) NOT NULL DEFAULT 'Unit',
    acquisition_date DATE DEFAULT NULL,
    price DECIMAL(15, 2) DEFAULT 0.00,
    brand VARCHAR(100) DEFAULT NULL,
    specification TEXT,
    image_url TEXT,
    qr_code VARCHAR(100) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE RESTRICT,
    INDEX idx_asset_code (asset_code),
    INDEX idx_asset_condition (condition_status),
    INDEX idx_asset_availability (availability_status)
) ENGINE=InnoDB;

-- 5. TABEL PEMINJAMAN (LOANS)
CREATE TABLE IF NOT EXISTS loans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    loan_code VARCHAR(50) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    asset_id INT NOT NULL,
    quantity_borrowed INT NOT NULL DEFAULT 1,
    borrow_date DATETIME NOT NULL,
    expected_return_date DATETIME NOT NULL,
    actual_return_date DATETIME DEFAULT NULL,
    purpose TEXT NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'active', 'returned', 'overdue') NOT NULL DEFAULT 'pending',
    approved_by INT DEFAULT NULL,
    rejection_reason TEXT DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_loan_code (loan_code),
    INDEX idx_loan_status (status),
    INDEX idx_loan_user (user_id)
) ENGINE=InnoDB;

-- 6. TABEL PENGEMBALIAN (ASSET_RETURNS)
CREATE TABLE IF NOT EXISTS asset_returns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    loan_id INT NOT NULL UNIQUE,
    return_date DATETIME NOT NULL,
    condition_on_return ENUM('baik', 'rusak_ringan', 'rusak_berat', 'hilang') NOT NULL DEFAULT 'baik',
    fine_amount DECIMAL(15, 2) DEFAULT 0.00,
    verified_by INT NOT NULL,
    inspection_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (loan_id) REFERENCES loans(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 7. TABEL PEMELIHARAAN & PERBAIKAN (MAINTENANCE_RECORDS)
CREATE TABLE IF NOT EXISTS maintenance_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticket_code VARCHAR(50) NOT NULL UNIQUE,
    asset_id INT NOT NULL,
    reported_by INT NOT NULL,
    issue_description TEXT NOT NULL,
    maintenance_type ENUM('rutin', 'perbaikan_ringan', 'perbaikan_berat') NOT NULL DEFAULT 'perbaikan_ringan',
    status ENUM('antrean', 'proses', 'selesai', 'dibatalkan') NOT NULL DEFAULT 'antrean',
    cost DECIMAL(15, 2) DEFAULT 0.00,
    technician_name VARCHAR(100) DEFAULT NULL,
    start_date DATE DEFAULT NULL,
    completion_date DATE DEFAULT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE,
    FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE RESTRICT,
    INDEX idx_maintenance_status (status)
) ENGINE=InnoDB;

-- 8. TABEL LOG AKTIVITAS (ACTIVITY_LOGS)
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    action VARCHAR(100) NOT NULL,
    details TEXT,
    ip_address VARCHAR(45) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;
    