-- Cloudflare D1 / SQLite Schema for Sona Sarson Admin & Storefront

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  admin_id INTEGER NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (admin_id) REFERENCES admin_users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  hindi_name TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  category TEXT NOT NULL,
  origin TEXT NOT NULL,
  extraction_temp TEXT NOT NULL,
  pungency_level TEXT NOT NULL,
  smoke_point TEXT NOT NULL,
  badge TEXT,
  description TEXT NOT NULL,
  tasting_notes_json TEXT NOT NULL,
  ideal_for_json TEXT NOT NULL,
  accent_color TEXT NOT NULL,
  image_path TEXT NOT NULL,
  contact_for_price INTEGER NOT NULL DEFAULT 0,
  pricing_columns_json TEXT NOT NULL,
  variants_json TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS preparation_videos (
  id TEXT PRIMARY KEY,
  step_number TEXT NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  video_url TEXT NOT NULL,
  poster_url TEXT,
  duration_label TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS verification_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  organic_status TEXT NOT NULL DEFAULT 'pending',
  organic_body_name TEXT,
  organic_cert_number TEXT,
  organic_cert_image_url TEXT,
  fssai_number TEXT,
  qr_verification_url TEXT,
  lab_reports_json TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS site_content (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  hero_badge TEXT NOT NULL,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_banner_image TEXT NOT NULL,
  culinary_banner_image TEXT NOT NULL,
  about_title TEXT NOT NULL,
  about_body TEXT NOT NULL,
  contact_address TEXT NOT NULL,
  contact_hours TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL DEFAULT '',
  dispatch_note TEXT NOT NULL,
  shipping_fee_inr INTEGER NOT NULL DEFAULT 90,
  free_shipping_threshold_inr INTEGER NOT NULL DEFAULT 1200,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  payment_method TEXT NOT NULL DEFAULT 'Cash on Delivery',
  items_json TEXT NOT NULL,
  subtotal_inr INTEGER NOT NULL,
  shipping_inr INTEGER NOT NULL,
  total_inr INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  tracking_note TEXT NOT NULL DEFAULT '',
  refund_status TEXT NOT NULL DEFAULT 'none',
  cancellation_reason TEXT NOT NULL DEFAULT '',
  stock_deducted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  inquiry_type TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);
