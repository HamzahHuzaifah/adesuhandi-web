-- =============================================================================
-- ADESUHANDI.COM — Complete MySQL Database Schema (cPanel / phpMyAdmin Ready)
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. USERS & 4-ROLE RBAC (Super Admin, Editor, Author, Administrator Konten)
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('super_admin', 'editor', 'author', 'content_admin') NOT NULL DEFAULT 'editor',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. SITE SETTINGS (Global Identity, Contacts, Socials, SEO, Analytics)
CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_group` VARCHAR(60) NOT NULL DEFAULT 'general',
  `label` VARCHAR(150) NOT NULL,
  `setting_value` LONGTEXT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. PAGE CONTENTS (100% Editable Static & Editorial Blocks per Page)
CREATE TABLE IF NOT EXISTS `page_contents` (
  `page_key` VARCHAR(80) NOT NULL,
  `title` VARCHAR(160) NOT NULL,
  `content_json` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. BOOKS (Katalog Karya Buku)
CREATE TABLE IF NOT EXISTS `books` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(180) NOT NULL,
  `title` VARCHAR(220) NOT NULL,
  `subtitle` VARCHAR(255) NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Pengembangan Diri',
  `year` VARCHAR(20) NOT NULL DEFAULT '2025',
  `publisher` VARCHAR(150) NULL DEFAULT 'Pustaka Ade',
  `isbn` VARCHAR(60) NULL,
  `pages` INT UNSIGNED NOT NULL DEFAULT 200,
  `format` VARCHAR(100) NULL DEFAULT 'Softcover & E-Book',
  `price` VARCHAR(60) NULL DEFAULT 'Rp89.000',
  `cover_image` VARCHAR(500) NULL,
  `back_cover_image` VARCHAR(500) NULL,
  `cover_tone` ENUM('teal', 'ivory', 'sage', 'charcoal', 'burgundy') NOT NULL DEFAULT 'teal',
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `synopsis_json` LONGTEXT NULL,
  `excerpts_json` LONGTEXT NULL,
  `toc_json` LONGTEXT NULL,
  `testimonials_json` LONGTEXT NULL,
  `buy_url` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_books_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ARTICLES / IDEAS (Ruang Gagasan & Pemikiran)
CREATE TABLE IF NOT EXISTS `articles` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(200) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(80) NOT NULL DEFAULT 'Education',
  `published_date` VARCHAR(60) NOT NULL,
  `read_time` VARCHAR(40) NOT NULL DEFAULT '5 menit baca',
  `excerpt` TEXT NULL,
  `pull_quote` TEXT NULL,
  `body_json` LONGTEXT NULL,
  `cover_image` VARCHAR(500) NULL,
  `author_id` INT UNSIGNED NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_articles_slug` (`slug`),
  KEY `idx_articles_category` (`category`),
  CONSTRAINT `fk_articles_author` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. JOURNAL ENTRIES (Catatan Perjalanan & Aktivitas)
CREATE TABLE IF NOT EXISTS `journal_entries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(200) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Teaching & Learning',
  `event_date` VARCHAR(60) NOT NULL,
  `location` VARCHAR(120) NULL,
  `summary` TEXT NULL,
  `story_json` LONGTEXT NULL,
  `caption` VARCHAR(255) NULL,
  `cover_image` VARCHAR(500) NULL,
  `gallery_json` LONGTEXT NULL,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_journal_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ACADEMY PROGRAMS (Kelas, Pelatihan & Mentoring)
CREATE TABLE IF NOT EXISTS `academy_programs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(180) NOT NULL,
  `title` VARCHAR(220) NOT NULL,
  `short_title` VARCHAR(120) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `format` VARCHAR(120) NULL,
  `duration` VARCHAR(100) NULL,
  `schedule` VARCHAR(150) NULL,
  `level` VARCHAR(150) NULL,
  `price` VARCHAR(80) NULL,
  `summary` TEXT NULL,
  `outcomes_json` LONGTEXT NULL,
  `syllabus_json` LONGTEXT NULL,
  `instructor_name` VARCHAR(120) NULL DEFAULT 'Ade Suhandi',
  `cover_image` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_academy_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. MEDIA ITEMS (Podcast, Video YouTube, Broadcasting)
CREATE TABLE IF NOT EXISTS `media_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `program` VARCHAR(120) NOT NULL,
  `category` VARCHAR(80) NOT NULL DEFAULT 'Podcast',
  `published_date` VARCHAR(60) NOT NULL,
  `duration` VARCHAR(30) NULL,
  `summary` TEXT NULL,
  `youtube_url` VARCHAR(500) NULL,
  `thumbnail_url` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. PROJECTS (Ekosistem & Inisiatif)
CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(180) NOT NULL,
  `name` VARCHAR(180) NOT NULL,
  `tagline` VARCHAR(255) NULL,
  `focus` VARCHAR(120) NOT NULL,
  `status_label` VARCHAR(60) NOT NULL DEFAULT 'Aktif',
  `summary` TEXT NULL,
  `background` TEXT NULL,
  `vision` TEXT NULL,
  `mission_json` LONGTEXT NULL,
  `programs_json` LONGTEXT NULL,
  `impact_json` LONGTEXT NULL,
  `collaboration_json` LONGTEXT NULL,
  `website_url` VARCHAR(500) NULL,
  `cover_image` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_projects_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. SERVICES (Layanan Profesional)
CREATE TABLE IF NOT EXISTS `services` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(180) NOT NULL,
  `title` VARCHAR(180) NOT NULL,
  `short_desc` TEXT NULL,
  `audience` VARCHAR(255) NULL,
  `format` VARCHAR(150) NULL,
  `description` TEXT NULL,
  `benefits_json` LONGTEXT NULL,
  `workflow_json` LONGTEXT NULL,
  `deliverables_json` LONGTEXT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_services_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. COLLABORATIONS (Pengajuan Kerja Sama & Proposal)
CREATE TABLE IF NOT EXISTS `collaborations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(140) NOT NULL,
  `organization` VARCHAR(180) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `whatsapp` VARCHAR(40) NOT NULL,
  `collab_type` VARCHAR(120) NOT NULL,
  `description` TEXT NOT NULL,
  `proposal_file` VARCHAR(500) NULL,
  `status` ENUM('new', 'reviewed', 'in_progress', 'archived') NOT NULL DEFAULT 'new',
  `admin_notes` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. MESSAGES (Pesan Pengunjung dari Halaman Contact)
CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(140) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `whatsapp` VARCHAR(40) NULL,
  `category` VARCHAR(120) NOT NULL DEFAULT 'General Inquiry',
  `subject` VARCHAR(220) NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('unread', 'read', 'replied', 'archived') NOT NULL DEFAULT 'unread',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. ACADEMY REGISTRATIONS (Pendaftar Kelas Academy)
CREATE TABLE IF NOT EXISTS `academy_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `program_title` VARCHAR(220) NOT NULL,
  `name` VARCHAR(140) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `whatsapp` VARCHAR(40) NOT NULL,
  `notes` TEXT NULL,
  `status` ENUM('new', 'contacted', 'confirmed', 'archived') NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. SUBSCRIBERS (Newsletter)
CREATE TABLE IF NOT EXISTS `subscribers` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(160) NOT NULL,
  `status` ENUM('active', 'unsubscribed') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_subscribers_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
