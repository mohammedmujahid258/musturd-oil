import { getCloudflareEnv } from "./cloudflare-env";
import {
  MustardProduct,
  PREPARATION_VIDEOS,
  PreparationVideoItem,
  PRODUCTS,
  VERIFICATION_CONFIG,
  VerificationConfig,
} from "./data";
import {
  generateSaltHex,
  generateSessionToken,
  getSessionTokenFromCookie,
  hashPassword,
  hashSessionToken,
  verifyPassword,
} from "./auth";

export interface SiteContent {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBannerImage: string;
  culinaryBannerImage: string;
  aboutTitle: string;
  aboutBody: string;
  contactAddress: string;
  contactHours: string;
  contactPhone: string;
  contactEmail: string;
  whatsappNumber: string;
  dispatchNote: string;
  shippingFeeInr: number;
  freeShippingThresholdInr: number;
  updatedAt: string;
}

export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
export type RefundStatus = "none" | "requested" | "approved" | "refunded" | "rejected";

export interface OrderItemRecord {
  sku: string;
  productId: string;
  name: string;
  size: string;
  qty: number;
  unitPriceInr: number;
  lineTotalInr: number;
}

export interface CustomerOrder {
  id: number;
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
  items: OrderItemRecord[];
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  status: OrderStatus;
  trackingNote: string;
  refundStatus: RefundStatus;
  cancellationReason: string;
  stockDeducted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductReview {
  id: number;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface CustomerEnquiry {
  id: number;
  referenceId: string;
  name: string;
  email: string;
  phone: string | null;
  inquiryType: string;
  message: string;
  status: "new" | "in-progress" | "resolved";
  createdAt: string;
}

export interface AdminSessionUser {
  adminId: number;
  email: string;
}

const DEFAULT_SITE_CONTENT: Omit<SiteContent, "updatedAt"> = {
  heroBadge: "2026 Rabi Harvest · Single-Origin Oils",
  heroTitle: "Golden Kachi Ghani mustard oil, slow-pressed in babool wood.",
  heroSubtitle:
    "Single-origin black and yellow mustard seeds from Bharatpur and Alwar, plus cold-pressed groundnut, coconut, sesame, almond, kalonji, flaxseed, and castor oils.",
  heroBannerImage: "",
  culinaryBannerImage: "/images/culinary-pairing.jpg",
  aboutTitle: "Why wooden friction beats industrial steel expellers",
  aboutBody:
    "High-speed metal screw expellers heat seeds past 110°C, scorching omega-3 fatty acids and stripping the sharp aromatic character of mustard. Our solid babool-wood Kolhu rotates slowly at 11 RPM so friction never exceeds 38°C.",
  contactAddress: "Plot 14, Krishi Upaj Mandi Road, Kumher, Bharatpur 321201, Rajasthan",
  contactHours: "Monday to Saturday, 9:00 AM – 6:00 PM IST (Morning press runs at 9:30 AM)",
  contactPhone: "+91 141 555 0194",
  contactEmail: "millhouse@sonasarson.example",
  whatsappNumber: "",
  dispatchNote: "Insulated glass cartons & lacquered tins ship every Tuesday and Friday pan-India.",
  shippingFeeInr: 90,
  freeShippingThresholdInr: 1200,
};

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS admin_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (admin_id) REFERENCES admin_users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS products (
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
  )`,
  `CREATE TABLE IF NOT EXISTS preparation_videos (
    id TEXT PRIMARY KEY,
    step_number TEXT NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    video_url TEXT NOT NULL,
    poster_url TEXT,
    duration_label TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS verification_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    organic_status TEXT NOT NULL DEFAULT 'pending',
    organic_body_name TEXT,
    organic_cert_number TEXT,
    organic_cert_image_url TEXT,
    fssai_number TEXT,
    qr_verification_url TEXT,
    lab_reports_json TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS site_content (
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
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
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
  )`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_id TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    inquiry_type TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL
  )`,
];

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number; last_row_id?: number } }>;
}

interface D1DatabaseLike {
  prepare(sql: string): D1PreparedStatementLike;
}

interface SqlExecutor {
  all<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
  first<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T | null>;
  run(sql: string, params?: unknown[]): Promise<{ changes: number; lastRowId?: number }>;
}

let nodeDb: {
  exec(sql: string): void;
  prepare(sql: string): {
    all(...params: unknown[]): unknown[];
    get(...params: unknown[]): unknown;
    run(...params: unknown[]): { changes: number | bigint; lastInsertRowid: number | bigint };
  };
} | null = null;
const initializedTargets = new WeakSet<object>();
const initializingTargets = new WeakMap<object, Promise<void>>();

async function ensureInitializedOnce(target: object, exec: SqlExecutor): Promise<void> {
  if (initializedTargets.has(target)) return;
  let pending = initializingTargets.get(target);
  if (!pending) {
    pending = ensureSchemaAndSeed(exec)
      .then(() => {
        initializedTargets.add(target);
      })
      .finally(() => {
        initializingTargets.delete(target);
      });
    initializingTargets.set(target, pending);
  }
  await pending;
}

async function getD1Binding(): Promise<D1DatabaseLike | null> {
  const env = getCloudflareEnv();
  if (env && env.DB && typeof (env.DB as D1DatabaseLike).prepare === "function") {
    return env.DB as D1DatabaseLike;
  }
  return null;
}

async function getNodeSqlite() {
  if (!nodeDb) {
    const fs = await import(/* webpackIgnore: true */ "node:fs");
    const path = await import(/* webpackIgnore: true */ "node:path");
    const sqliteMod = await import(/* webpackIgnore: true */ "better-sqlite3");
    const Database = sqliteMod.default;
    const dataDir = path.join(process.cwd(), "data");
    fs.mkdirSync(dataDir, { recursive: true });
    const db = new Database(path.join(dataDir, "millhouse.sqlite"));
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    nodeDb = db;
  }
  return nodeDb;
}

async function getExecutor(): Promise<SqlExecutor> {
  const d1 = await getD1Binding();
  if (d1) {
    const exec: SqlExecutor = {
      async all<T>(sql: string, params: unknown[] = []) {
        const res = await d1.prepare(sql).bind(...params).all<T>();
        return res.results || [];
      },
      async first<T>(sql: string, params: unknown[] = []) {
        return await d1.prepare(sql).bind(...params).first<T>();
      },
      async run(sql: string, params: unknown[] = []) {
        const res = await d1.prepare(sql).bind(...params).run();
        return {
          changes: Number(res.meta?.changes ?? 0),
          lastRowId:
            res.meta?.last_row_id !== undefined ? Number(res.meta.last_row_id) : undefined,
        };
      },
    };
    await ensureInitializedOnce(d1, exec);
    return exec;
  }

  if (getCloudflareEnv() !== undefined) {
    throw new Error(
      "Cloudflare D1 database binding (DB) is not configured in wrangler.jsonc."
    );
  }

  const db = await getNodeSqlite();
  const exec: SqlExecutor = {
    async all<T>(sql: string, params: unknown[] = []) {
      return db.prepare(sql).all(...params) as T[];
    },
    async first<T>(sql: string, params: unknown[] = []) {
      return (db.prepare(sql).get(...params) as T | undefined) ?? null;
    },
    async run(sql: string, params: unknown[] = []) {
      const info = db.prepare(sql).run(...params);
      return {
        changes: Number(info.changes),
        lastRowId: Number(info.lastInsertRowid),
      };
    },
  };
  await ensureInitializedOnce(db, exec);
  return exec;
}

async function ensureSchemaAndSeed(exec: SqlExecutor) {
  for (const stmt of SCHEMA_STATEMENTS) {
    await exec.run(stmt);
  }

  // Safe migrations for existing databases
  const scCols = await exec.all<{ name: string }>("PRAGMA table_info(site_content)");
  if (!scCols.some((c) => c.name === "whatsapp_number")) {
    await exec.run("ALTER TABLE site_content ADD COLUMN whatsapp_number TEXT NOT NULL DEFAULT ''");
  }
  if (!scCols.some((c) => c.name === "shipping_fee_inr")) {
    await exec.run(
      "ALTER TABLE site_content ADD COLUMN shipping_fee_inr INTEGER NOT NULL DEFAULT 90"
    );
  }
  if (!scCols.some((c) => c.name === "free_shipping_threshold_inr")) {
    await exec.run(
      "ALTER TABLE site_content ADD COLUMN free_shipping_threshold_inr INTEGER NOT NULL DEFAULT 1200"
    );
  }

  const ordCols = await exec.all<{ name: string }>("PRAGMA table_info(orders)");
  if (!ordCols.some((c) => c.name === "tracking_note")) {
    await exec.run("ALTER TABLE orders ADD COLUMN tracking_note TEXT NOT NULL DEFAULT ''");
  }
  if (!ordCols.some((c) => c.name === "refund_status")) {
    await exec.run("ALTER TABLE orders ADD COLUMN refund_status TEXT NOT NULL DEFAULT 'none'");
  }
  if (!ordCols.some((c) => c.name === "cancellation_reason")) {
    await exec.run("ALTER TABLE orders ADD COLUMN cancellation_reason TEXT NOT NULL DEFAULT ''");
  }

  const now = new Date().toISOString();

  const productCount = await exec.first<{ count: number }>(
    "SELECT COUNT(*) AS count FROM products"
  );
  if ((productCount?.count ?? 0) === 0) {
    for (let idx = 0; idx < PRODUCTS.length; idx++) {
      const p = PRODUCTS[idx];
      await exec.run(
        `INSERT INTO products (
          id, slug, name, hindi_name, subtitle, category, origin,
          extraction_temp, pungency_level, smoke_point, badge, description,
          tasting_notes_json, ideal_for_json, accent_color, image_path,
          contact_for_price, pricing_columns_json, variants_json, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.id,
          p.slug,
          p.name,
          p.hindiName,
          p.subtitle,
          p.category,
          p.origin,
          p.extractionTemp,
          p.pungencyLevel,
          p.smokePoint,
          p.badge ?? null,
          p.description,
          JSON.stringify(p.tastingNotes),
          JSON.stringify(p.idealFor),
          p.accentColor,
          p.imagePath,
          p.contactForPrice ? 1 : 0,
          JSON.stringify({
            ...p.pricingColumns,
            stockQuantity: p.contactForPrice ? 0 : 50,
            availability: p.contactForPrice ? "contact-for-price" : "available",
          }),
          JSON.stringify(p.variants),
          idx + 1,
          now,
        ]
      );
    }
  }

  const videoCount = await exec.first<{ count: number }>(
    "SELECT COUNT(*) AS count FROM preparation_videos"
  );
  if ((videoCount?.count ?? 0) === 0 && PREPARATION_VIDEOS.length > 0) {
    for (let idx = 0; idx < PREPARATION_VIDEOS.length; idx++) {
      const v = PREPARATION_VIDEOS[idx];
      await exec.run(
        `INSERT INTO preparation_videos (
          id, step_number, title, short_description, video_url, poster_url, duration_label, sort_order, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          v.id,
          v.stepNumber,
          v.title,
          v.shortDescription,
          v.videoUrl,
          v.posterUrl ?? null,
          v.durationLabel ?? null,
          idx + 1,
          now,
        ]
      );
    }
  }

  const verifRow = await exec.first("SELECT id FROM verification_settings WHERE id = 1");
  if (!verifRow) {
    await exec.run(
      `INSERT INTO verification_settings (
        id, organic_status, organic_body_name, organic_cert_number,
        organic_cert_image_url, fssai_number, qr_verification_url, lab_reports_json, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        VERIFICATION_CONFIG.organicStatus,
        VERIFICATION_CONFIG.organicBodyName,
        VERIFICATION_CONFIG.organicCertNumber,
        VERIFICATION_CONFIG.organicCertImageUrl,
        VERIFICATION_CONFIG.fssaiNumber,
        VERIFICATION_CONFIG.qrVerificationUrl,
        JSON.stringify(VERIFICATION_CONFIG.labReports),
        now,
      ]
    );
  }

  const contentRow = await exec.first("SELECT id FROM site_content WHERE id = 1");
  if (!contentRow) {
    await exec.run(
      `INSERT INTO site_content (
        id, hero_badge, hero_title, hero_subtitle, hero_banner_image, culinary_banner_image,
        about_title, about_body, contact_address, contact_hours, contact_phone,
        contact_email, whatsapp_number, dispatch_note, shipping_fee_inr, free_shipping_threshold_inr, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        DEFAULT_SITE_CONTENT.heroBadge,
        DEFAULT_SITE_CONTENT.heroTitle,
        DEFAULT_SITE_CONTENT.heroSubtitle,
        DEFAULT_SITE_CONTENT.heroBannerImage,
        DEFAULT_SITE_CONTENT.culinaryBannerImage,
        DEFAULT_SITE_CONTENT.aboutTitle,
        DEFAULT_SITE_CONTENT.aboutBody,
        DEFAULT_SITE_CONTENT.contactAddress,
        DEFAULT_SITE_CONTENT.contactHours,
        DEFAULT_SITE_CONTENT.contactPhone,
        DEFAULT_SITE_CONTENT.contactEmail,
        DEFAULT_SITE_CONTENT.whatsappNumber,
        DEFAULT_SITE_CONTENT.dispatchNote,
        DEFAULT_SITE_CONTENT.shippingFeeInr,
        DEFAULT_SITE_CONTENT.freeShippingThresholdInr,
        now,
      ]
    );
  }
}

async function getEnvVar(key: string): Promise<string> {
  const env = getCloudflareEnv();
  if (env && typeof env[key] === "string") {
    return env[key] as string;
  }
  return process.env[key] || "";
}

async function ensureAdminSeeded(exec: SqlExecutor): Promise<void> {
  const countRow = await exec.first<{ count: number }>(
    "SELECT COUNT(*) AS count FROM admin_users"
  );
  if ((countRow?.count ?? 0) > 0) return;

  const email = (await getEnvVar("ADMIN_EMAIL")).trim().toLowerCase();
  const password = await getEnvVar("ADMIN_PASSWORD");
  if (!email || !password) return;

  const salt = generateSaltHex(16);
  const hash = await hashPassword(password, salt);
  await exec.run(
    "INSERT INTO admin_users (email, password_hash, salt, created_at) VALUES (?, ?, ?, ?)",
    [email, hash, salt, new Date().toISOString()]
  );
}

// ---------- Auth & Sessions ----------

export async function hasAnyAdminUser(): Promise<boolean> {
  const exec = await getExecutor();
  await ensureAdminSeeded(exec);
  const row = await exec.first<{ count: number }>("SELECT COUNT(*) AS count FROM admin_users");
  return (row?.count ?? 0) > 0;
}

export async function createInitialAdmin(
  emailInput: string,
  passwordInput: string
): Promise<{ token: string; user: AdminSessionUser }> {
  const exec = await getExecutor();
  const existing = await exec.first<{ count: number }>(
    "SELECT COUNT(*) AS count FROM admin_users"
  );
  if ((existing?.count ?? 0) > 0) {
    throw new Error("Admin account already configured.");
  }

  const email = emailInput.trim().toLowerCase();
  const salt = generateSaltHex(16);
  const hash = await hashPassword(passwordInput, salt);
  const now = new Date();

  const info = await exec.run(
    "INSERT INTO admin_users (email, password_hash, salt, created_at) VALUES (?, ?, ?, ?)",
    [email, hash, salt, now.toISOString()]
  );

  const adminId = Number(info.lastRowId || 1);
  const token = generateSessionToken();
  const tokenHash = await hashSessionToken(token);
  const expires = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  await exec.run(
    "INSERT INTO admin_sessions (admin_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?)",
    [adminId, tokenHash, expires.toISOString(), now.toISOString()]
  );

  return { token, user: { adminId, email } };
}

export async function changeAdminPassword(
  adminId: number,
  currentPassword: string,
  newPassword: string
): Promise<boolean> {
  const exec = await getExecutor();
  const user = await exec.first<{ id: number; password_hash: string; salt: string }>(
    "SELECT id, password_hash, salt FROM admin_users WHERE id = ?",
    [adminId]
  );
  if (!user) return false;

  const valid = await verifyPassword(currentPassword, user.salt, user.password_hash);
  if (!valid) return false;

  const newSalt = generateSaltHex(16);
  const newHash = await hashPassword(newPassword, newSalt);
  await exec.run("UPDATE admin_users SET password_hash = ?, salt = ? WHERE id = ?", [
    newHash,
    newSalt,
    adminId,
  ]);

  const currentToken = await getSessionTokenFromCookie();
  if (currentToken) {
    const currentTokenHash = await hashSessionToken(currentToken);
    await exec.run("DELETE FROM admin_sessions WHERE admin_id = ? AND token_hash != ?", [
      adminId,
      currentTokenHash,
    ]);
  } else {
    await exec.run("DELETE FROM admin_sessions WHERE admin_id = ?", [adminId]);
  }
  return true;
}

export async function authenticateAdmin(
  emailInput: string,
  passwordInput: string
): Promise<{ token: string; user: AdminSessionUser } | null> {
  const exec = await getExecutor();
  await ensureAdminSeeded(exec);
  const email = emailInput.trim().toLowerCase();
  const user = await exec.first<{
    id: number;
    email: string;
    password_hash: string;
    salt: string;
  }>("SELECT id, email, password_hash, salt FROM admin_users WHERE email = ?", [email]);

  if (!user) return null;
  const valid = await verifyPassword(passwordInput, user.salt, user.password_hash);
  if (!valid) return null;

  const token = generateSessionToken();
  const tokenHash = await hashSessionToken(token);
  const now = new Date();
  const expires = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  await exec.run(
    "INSERT INTO admin_sessions (admin_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?)",
    [user.id, tokenHash, expires.toISOString(), now.toISOString()]
  );

  return { token, user: { adminId: user.id, email: user.email } };
}

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const token = await getSessionTokenFromCookie();
  if (!token) return null;

  const exec = await getExecutor();
  const tokenHash = await hashSessionToken(token);
  const row = await exec.first<{
    session_id: number;
    expires_at: string;
    admin_id: number;
    email: string;
  }>(
    `SELECT s.id AS session_id, s.expires_at, u.id AS admin_id, u.email
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.admin_id
     WHERE s.token_hash = ?`,
    [tokenHash]
  );

  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await exec.run("DELETE FROM admin_sessions WHERE id = ?", [row.session_id]);
    return null;
  }

  return { adminId: row.admin_id, email: row.email };
}

export async function revokeCurrentAdminSession(): Promise<void> {
  const token = await getSessionTokenFromCookie();
  if (!token) return;
  const exec = await getExecutor();
  const tokenHash = await hashSessionToken(token);
  await exec.run("DELETE FROM admin_sessions WHERE token_hash = ?", [tokenHash]);
}

// ---------- Products CRUD ----------

function mapProductRow(row: Record<string, unknown>): MustardProduct {
  const pricingColumns = JSON.parse(String(row.pricing_columns_json));
  const contactForPrice = Boolean(row.contact_for_price);
  const rawStock = pricingColumns.stockQuantity;
  const stockQuantity = typeof rawStock === "number" ? rawStock : contactForPrice ? 0 : 50;
  const availability =
    pricingColumns.availability ||
    (contactForPrice ? "contact-for-price" : stockQuantity <= 0 ? "out-of-stock" : "available");
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    hindiName: String(row.hindi_name),
    subtitle: String(row.subtitle),
    category: row.category as MustardProduct["category"],
    origin: String(row.origin),
    extractionTemp: String(row.extraction_temp),
    pungencyLevel: row.pungency_level as MustardProduct["pungencyLevel"],
    smokePoint: String(row.smoke_point),
    badge: row.badge ? String(row.badge) : undefined,
    description: String(row.description),
    tastingNotes: JSON.parse(String(row.tasting_notes_json)),
    idealFor: JSON.parse(String(row.ideal_for_json)),
    accentColor: String(row.accent_color),
    imagePath: String(row.image_path),
    contactForPrice,
    availability,
    stockQuantity,
    pricingColumns,
    variants: JSON.parse(String(row.variants_json)),
  };
}

export async function getProducts(): Promise<MustardProduct[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>(
    "SELECT * FROM products ORDER BY sort_order ASC, name ASC"
  );
  return rows.map(mapProductRow);
}

export async function upsertProduct(product: MustardProduct): Promise<MustardProduct> {
  const exec = await getExecutor();
  const now = new Date().toISOString();
  const stockQuantity =
    typeof product.stockQuantity === "number"
      ? Math.max(0, Math.floor(product.stockQuantity))
      : product.contactForPrice
        ? 0
        : 50;
  const computedAvailability = product.contactForPrice
    ? "contact-for-price"
    : stockQuantity <= 0 || product.availability === "out-of-stock"
      ? "out-of-stock"
      : "available";
  const pricingWithAvailability = {
    ...product.pricingColumns,
    stockQuantity,
    availability: computedAvailability,
  };

  const existing = await exec.first<{ id: string }>("SELECT id FROM products WHERE id = ?", [
    product.id,
  ]);

  if (existing) {
    await exec.run(
      `UPDATE products SET
        slug = ?, name = ?, hindi_name = ?, subtitle = ?, category = ?, origin = ?,
        extraction_temp = ?, pungency_level = ?, smoke_point = ?, badge = ?, description = ?,
        tasting_notes_json = ?, ideal_for_json = ?, accent_color = ?, image_path = ?,
        contact_for_price = ?, pricing_columns_json = ?, variants_json = ?, updated_at = ?
      WHERE id = ?`,
      [
        product.slug,
        product.name,
        product.hindiName,
        product.subtitle,
        product.category,
        product.origin,
        product.extractionTemp,
        product.pungencyLevel,
        product.smokePoint,
        product.badge ?? null,
        product.description,
        JSON.stringify(product.tastingNotes),
        JSON.stringify(product.idealFor),
        product.accentColor,
        product.imagePath,
        product.contactForPrice ? 1 : 0,
        JSON.stringify(pricingWithAvailability),
        JSON.stringify(product.variants),
        now,
        product.id,
      ]
    );
  } else {
    const maxRow = await exec.first<{ max_order: number }>(
      "SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM products"
    );
    await exec.run(
      `INSERT INTO products (
        id, slug, name, hindi_name, subtitle, category, origin,
        extraction_temp, pungency_level, smoke_point, badge, description,
        tasting_notes_json, ideal_for_json, accent_color, image_path,
        contact_for_price, pricing_columns_json, variants_json, sort_order, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        product.id,
        product.slug,
        product.name,
        product.hindiName,
        product.subtitle,
        product.category,
        product.origin,
        product.extractionTemp,
        product.pungencyLevel,
        product.smokePoint,
        product.badge ?? null,
        product.description,
        JSON.stringify(product.tastingNotes),
        JSON.stringify(product.idealFor),
        product.accentColor,
        product.imagePath,
        product.contactForPrice ? 1 : 0,
        JSON.stringify(pricingWithAvailability),
        JSON.stringify(product.variants),
        (maxRow?.max_order ?? 0) + 1,
        now,
      ]
    );
  }

  const saved = await exec.first<Record<string, unknown>>("SELECT * FROM products WHERE id = ?", [
    product.id,
  ]);
  return mapProductRow(saved!);
}

export async function deleteProductById(id: string): Promise<boolean> {
  const exec = await getExecutor();
  const result = await exec.run("DELETE FROM products WHERE id = ?", [id]);
  return result.changes > 0;
}

// ---------- Preparation Videos CRUD ----------

function mapVideoRow(row: Record<string, unknown>): PreparationVideoItem {
  return {
    id: String(row.id),
    stepNumber: String(row.step_number),
    title: String(row.title),
    shortDescription: String(row.short_description),
    videoUrl: String(row.video_url),
    posterUrl: row.poster_url ? String(row.poster_url) : undefined,
    durationLabel: row.duration_label ? String(row.duration_label) : undefined,
  };
}

export async function getPreparationVideos(): Promise<PreparationVideoItem[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>(
    "SELECT * FROM preparation_videos ORDER BY sort_order ASC, step_number ASC"
  );
  return rows.map(mapVideoRow);
}

export async function upsertPreparationVideo(
  video: PreparationVideoItem
): Promise<PreparationVideoItem> {
  const exec = await getExecutor();
  const existing = await exec.first<{ id: string }>(
    "SELECT id FROM preparation_videos WHERE id = ?",
    [video.id]
  );

  if (existing) {
    await exec.run(
      `UPDATE preparation_videos SET
        step_number = ?, title = ?, short_description = ?, video_url = ?, poster_url = ?, duration_label = ?
      WHERE id = ?`,
      [
        video.stepNumber,
        video.title,
        video.shortDescription,
        video.videoUrl,
        video.posterUrl ?? null,
        video.durationLabel ?? null,
        video.id,
      ]
    );
  } else {
    const maxRow = await exec.first<{ max_order: number }>(
      "SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM preparation_videos"
    );
    await exec.run(
      `INSERT INTO preparation_videos (
        id, step_number, title, short_description, video_url, poster_url, duration_label, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        video.id,
        video.stepNumber,
        video.title,
        video.shortDescription,
        video.videoUrl,
        video.posterUrl ?? null,
        video.durationLabel ?? null,
        (maxRow?.max_order ?? 0) + 1,
        new Date().toISOString(),
      ]
    );
  }

  const row = await exec.first<Record<string, unknown>>(
    "SELECT * FROM preparation_videos WHERE id = ?",
    [video.id]
  );
  return mapVideoRow(row!);
}

export async function deletePreparationVideoById(id: string): Promise<boolean> {
  const exec = await getExecutor();
  const result = await exec.run("DELETE FROM preparation_videos WHERE id = ?", [id]);
  return result.changes > 0;
}

// ---------- Verification Config ----------

export async function getVerificationConfig(): Promise<VerificationConfig> {
  const exec = await getExecutor();
  const row = await exec.first<Record<string, unknown>>(
    "SELECT * FROM verification_settings WHERE id = 1"
  );
  if (!row) return VERIFICATION_CONFIG;
  return {
    organicStatus: row.organic_status === "certified" ? "certified" : "pending",
    organicBodyName: row.organic_body_name ? String(row.organic_body_name) : null,
    organicCertNumber: row.organic_cert_number ? String(row.organic_cert_number) : null,
    organicCertImageUrl: row.organic_cert_image_url ? String(row.organic_cert_image_url) : null,
    fssaiNumber: row.fssai_number ? String(row.fssai_number) : null,
    qrVerificationUrl: row.qr_verification_url ? String(row.qr_verification_url) : null,
    labReports: JSON.parse(String(row.lab_reports_json || "[]")),
  };
}

export async function updateVerificationConfig(
  config: VerificationConfig
): Promise<VerificationConfig> {
  const exec = await getExecutor();
  await exec.run(
    `UPDATE verification_settings SET
      organic_status = ?, organic_body_name = ?, organic_cert_number = ?,
      organic_cert_image_url = ?, fssai_number = ?, qr_verification_url = ?,
      lab_reports_json = ?, updated_at = ?
    WHERE id = 1`,
    [
      config.organicStatus,
      config.organicBodyName || null,
      config.organicCertNumber || null,
      config.organicCertImageUrl || null,
      config.fssaiNumber || null,
      config.qrVerificationUrl || null,
      JSON.stringify(config.labReports || []),
      new Date().toISOString(),
    ]
  );
  return getVerificationConfig();
}

// ---------- Site Content ----------

export async function getSiteContent(): Promise<SiteContent> {
  const exec = await getExecutor();
  const row = await exec.first<Record<string, unknown>>("SELECT * FROM site_content WHERE id = 1");
  if (!row) {
    return { ...DEFAULT_SITE_CONTENT, updatedAt: new Date().toISOString() };
  }
  return {
    heroBadge: String(row.hero_badge),
    heroTitle: String(row.hero_title),
    heroSubtitle: String(row.hero_subtitle),
    heroBannerImage: String(row.hero_banner_image),
    culinaryBannerImage: String(row.culinary_banner_image),
    aboutTitle: String(row.about_title),
    aboutBody: String(row.about_body),
    contactAddress: String(row.contact_address),
    contactHours: String(row.contact_hours),
    contactPhone: String(row.contact_phone),
    contactEmail: String(row.contact_email),
    whatsappNumber: String(row.whatsapp_number || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""),
    dispatchNote: String(row.dispatch_note),
    shippingFeeInr: Number(row.shipping_fee_inr ?? 90),
    freeShippingThresholdInr: Number(row.free_shipping_threshold_inr ?? 1200),
    updatedAt: String(row.updated_at),
  };
}

export async function updateSiteContent(
  content: Omit<SiteContent, "updatedAt">
): Promise<SiteContent> {
  const exec = await getExecutor();
  const now = new Date().toISOString();
  await exec.run(
    `UPDATE site_content SET
      hero_badge = ?, hero_title = ?, hero_subtitle = ?, hero_banner_image = ?,
      culinary_banner_image = ?, about_title = ?, about_body = ?, contact_address = ?,
      contact_hours = ?, contact_phone = ?, contact_email = ?, whatsapp_number = ?,
      dispatch_note = ?, shipping_fee_inr = ?, free_shipping_threshold_inr = ?, updated_at = ?
    WHERE id = 1`,
    [
      content.heroBadge,
      content.heroTitle,
      content.heroSubtitle,
      content.heroBannerImage,
      content.culinaryBannerImage,
      content.aboutTitle,
      content.aboutBody,
      content.contactAddress,
      content.contactHours,
      content.contactPhone,
      content.contactEmail,
      content.whatsappNumber || "",
      content.dispatchNote,
      Math.max(0, Math.floor(Number(content.shippingFeeInr ?? 90))),
      Math.max(0, Math.floor(Number(content.freeShippingThresholdInr ?? 1200))),
      now,
    ]
  );
  return getSiteContent();
}

// ---------- Enquiries ----------

function mapEnquiryRow(row: Record<string, unknown>): CustomerEnquiry {
  return {
    id: Number(row.id),
    referenceId: String(row.reference_id),
    name: String(row.name),
    email: String(row.email),
    phone: row.phone ? String(row.phone) : null,
    inquiryType: String(row.inquiry_type),
    message: String(row.message),
    status: (row.status as CustomerEnquiry["status"]) || "new",
    createdAt: String(row.created_at),
  };
}

export async function createEnquiry(input: {
  referenceId: string;
  name: string;
  email: string;
  phone: string | null;
  inquiryType: string;
  message: string;
}): Promise<CustomerEnquiry> {
  const exec = await getExecutor();
  const now = new Date().toISOString();
  const info = await exec.run(
    `INSERT INTO enquiries (reference_id, name, email, phone, inquiry_type, message, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'new', ?)`,
    [
      input.referenceId,
      input.name,
      input.email,
      input.phone,
      input.inquiryType,
      input.message,
      now,
    ]
  );

  const row = await exec.first<Record<string, unknown>>(
    "SELECT * FROM enquiries WHERE id = ?",
    [info.lastRowId]
  );
  return mapEnquiryRow(row!);
}

export async function getEnquiries(): Promise<CustomerEnquiry[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>(
    "SELECT * FROM enquiries ORDER BY id DESC"
  );
  return rows.map(mapEnquiryRow);
}

export async function updateEnquiryStatus(
  id: number,
  status: CustomerEnquiry["status"]
): Promise<CustomerEnquiry | null> {
  const exec = await getExecutor();
  const result = await exec.run("UPDATE enquiries SET status = ? WHERE id = ?", [status, id]);
  if (result.changes === 0) return null;
  const row = await exec.first<Record<string, unknown>>("SELECT * FROM enquiries WHERE id = ?", [
    id,
  ]);
  return row ? mapEnquiryRow(row) : null;
}

// ---------- Orders & Stock Management ----------

function mapOrderRow(row: Record<string, unknown>): CustomerOrder {
  return {
    id: Number(row.id),
    orderId: String(row.order_id),
    customerName: String(row.customer_name),
    phone: String(row.phone),
    address: String(row.address),
    city: String(row.city),
    state: String(row.state),
    pincode: String(row.pincode),
    paymentMethod: String(row.payment_method),
    items: JSON.parse(String(row.items_json)),
    subtotalInr: Number(row.subtotal_inr),
    shippingInr: Number(row.shipping_inr),
    totalInr: Number(row.total_inr),
    status: (row.status as OrderStatus) || "Pending",
    trackingNote: String(row.tracking_note || ""),
    refundStatus: (row.refund_status as RefundStatus) || "none",
    cancellationReason: String(row.cancellation_reason || ""),
    stockDeducted: Boolean(row.stock_deducted),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function createOrder(input: {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
  items: { productId: string; sku: string; size: string; qty: number }[];
}): Promise<{ ok: true; order: CustomerOrder } | { ok: false; error: string }> {
  const exec = await getExecutor();
  const products = await getProducts();
  const verifiedItems: OrderItemRecord[] = [];
  let subtotalInr = 0;

  for (const reqItem of input.items) {
    const product = products.find((p) => p.id === reqItem.productId);
    if (!product) {
      return { ok: false, error: `Product "${reqItem.productId}" is no longer available.` };
    }
    if (product.contactForPrice) {
      return { ok: false, error: `"${product.name}" requires contacting us for pricing.` };
    }
    const availableStock = product.stockQuantity ?? 0;
    if (product.availability === "out-of-stock" || availableStock <= 0) {
      return { ok: false, error: `"${product.name}" is currently Out of Stock.` };
    }
    if (reqItem.qty <= 0 || !Number.isInteger(reqItem.qty)) {
      return { ok: false, error: `Invalid quantity for "${product.name}".` };
    }
    if (reqItem.qty > availableStock) {
      return {
        ok: false,
        error: `Only ${availableStock} unit(s) of "${product.name}" are currently in stock.`,
      };
    }

    const variant =
      product.variants.find((v) => v.sku === reqItem.sku) ||
      product.variants.find((v) => v.size === reqItem.size);
    if (!variant) {
      return {
        ok: false,
        error: `Selected pack "${reqItem.size}" for "${product.name}" is unavailable.`,
      };
    }

    const lineTotalInr = variant.priceInr * reqItem.qty;
    subtotalInr += lineTotalInr;
    verifiedItems.push({
      sku: variant.sku,
      productId: product.id,
      name: `${product.name} (${product.hindiName})`,
      size: variant.size,
      qty: reqItem.qty,
      unitPriceInr: variant.priceInr,
      lineTotalInr,
    });
  }

  if (verifiedItems.length === 0) {
    return { ok: false, error: "Your cart is empty." };
  }

  const site = await getSiteContent();
  const shippingInr = subtotalInr >= site.freeShippingThresholdInr ? 0 : site.shippingFeeInr;
  const totalInr = subtotalInr + shippingInr;
  const now = new Date().toISOString();
  const datePart = now.slice(0, 10).replace(/-/g, "");
  const randPart = Math.floor(1000 + Math.random() * 9000);
  const orderId = `SS-${datePart}-${randPart}`;

  await exec.run(
    `INSERT INTO orders (
      order_id, customer_name, phone, address, city, state, pincode,
      payment_method, items_json, subtotal_inr, shipping_inr, total_inr,
      status, stock_deducted, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', 0, ?, ?)`,
    [
      orderId,
      input.customerName,
      input.phone,
      input.address,
      input.city,
      input.state,
      input.pincode,
      input.paymentMethod,
      JSON.stringify(verifiedItems),
      subtotalInr,
      shippingInr,
      totalInr,
      now,
      now,
    ]
  );

  const created = await getOrderByOrderId(orderId);
  return { ok: true, order: created! };
}

export async function getOrders(): Promise<CustomerOrder[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>("SELECT * FROM orders ORDER BY id DESC");
  return rows.map(mapOrderRow);
}

export async function getOrderByOrderId(orderId: string): Promise<CustomerOrder | null> {
  const exec = await getExecutor();
  const row = await exec.first<Record<string, unknown>>(
    "SELECT * FROM orders WHERE order_id = ?",
    [orderId]
  );
  return row ? mapOrderRow(row) : null;
}

function normalizePhoneDigits(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export async function getOrderByIdAndPhone(
  orderId: string,
  phone: string
): Promise<CustomerOrder | null> {
  const order = await getOrderByOrderId(orderId.trim().toUpperCase());
  if (!order) return null;
  if (normalizePhoneDigits(order.phone) !== normalizePhoneDigits(phone)) {
    return null;
  }
  return order;
}

export async function requestOrderCancellation(
  orderId: string,
  phone: string,
  reason: string
): Promise<{ ok: true; order: CustomerOrder } | { ok: false; error: string }> {
  const order = await getOrderByIdAndPhone(orderId, phone);
  if (!order) {
    return { ok: false, error: "Order not found or phone number does not match." };
  }
  if (order.status === "Cancelled") {
    return { ok: false, error: "This order is already cancelled." };
  }
  const exec = await getExecutor();
  const now = new Date().toISOString();
  await exec.run(
    "UPDATE orders SET refund_status = 'requested', cancellation_reason = ?, updated_at = ? WHERE order_id = ?",
    [reason.trim(), now, order.orderId]
  );
  const updated = await getOrderByOrderId(order.orderId);
  return { ok: true, order: updated! };
}

export async function updateOrderStatus(
  orderId: string,
  newStatus: OrderStatus,
  trackingNote?: string,
  refundStatus?: RefundStatus
): Promise<{ ok: true; order: CustomerOrder } | { ok: false; error: string }> {
  const exec = await getExecutor();
  const order = await getOrderByOrderId(orderId);
  if (!order) {
    return { ok: false, error: "Order not found." };
  }

  const shouldDeduct =
    !order.stockDeducted &&
    (newStatus === "Confirmed" || newStatus === "Shipped" || newStatus === "Delivered");
  const shouldRestore = order.stockDeducted && newStatus === "Cancelled";

  let nextStockDeducted = order.stockDeducted;
  if (shouldDeduct) {
    const products = await getProducts();
    for (const item of order.items) {
      const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        const nextQty = Math.max(0, (prod.stockQuantity ?? 0) - item.qty);
        await upsertProduct({
          ...prod,
          stockQuantity: nextQty,
          availability: nextQty <= 0 ? "out-of-stock" : "available",
        });
      }
    }
    nextStockDeducted = true;
  } else if (shouldRestore) {
    const products = await getProducts();
    for (const item of order.items) {
      const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        const nextQty = (prod.stockQuantity ?? 0) + item.qty;
        await upsertProduct({
          ...prod,
          stockQuantity: nextQty,
          availability: nextQty > 0 ? "available" : prod.availability,
        });
      }
    }
    nextStockDeducted = false;
  }

  const now = new Date().toISOString();
  const nextNote = trackingNote !== undefined ? trackingNote.trim() : order.trackingNote;
  const nextRefund = refundStatus !== undefined ? refundStatus : order.refundStatus;

  await exec.run(
    "UPDATE orders SET status = ?, tracking_note = ?, refund_status = ?, stock_deducted = ?, updated_at = ? WHERE order_id = ?",
    [newStatus, nextNote, nextRefund, nextStockDeducted ? 1 : 0, now, orderId]
  );

  const updated = await getOrderByOrderId(orderId);
  return { ok: true, order: updated! };
}

// ---------- Customer Reviews & Moderation ----------

function mapReviewRow(row: Record<string, unknown>): ProductReview {
  return {
    id: Number(row.id),
    productId: String(row.product_id),
    customerName: String(row.customer_name),
    rating: Number(row.rating),
    comment: String(row.comment),
    status: (row.status as ProductReview["status"]) || "pending",
    createdAt: String(row.created_at),
  };
}

export async function createReview(input: {
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
}): Promise<ProductReview> {
  const exec = await getExecutor();
  const now = new Date().toISOString();
  const rating = Math.min(5, Math.max(1, Math.round(input.rating)));
  const info = await exec.run(
    `INSERT INTO reviews (product_id, customer_name, rating, comment, status, created_at)
     VALUES (?, ?, ?, ?, 'pending', ?)`,
    [input.productId, input.customerName.trim(), rating, input.comment.trim(), now]
  );
  const row = await exec.first<Record<string, unknown>>("SELECT * FROM reviews WHERE id = ?", [
    info.lastRowId,
  ]);
  return mapReviewRow(row!);
}

export async function getApprovedReviewsForProduct(productId: string): Promise<ProductReview[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>(
    "SELECT * FROM reviews WHERE product_id = ? AND status = 'approved' ORDER BY id DESC",
    [productId]
  );
  return rows.map(mapReviewRow);
}

export async function getAllReviews(): Promise<ProductReview[]> {
  const exec = await getExecutor();
  const rows = await exec.all<Record<string, unknown>>("SELECT * FROM reviews ORDER BY id DESC");
  return rows.map(mapReviewRow);
}

export async function moderateReview(
  id: number,
  status: ProductReview["status"]
): Promise<ProductReview | null> {
  const exec = await getExecutor();
  const res = await exec.run("UPDATE reviews SET status = ? WHERE id = ?", [status, id]);
  if (res.changes === 0) return null;
  const row = await exec.first<Record<string, unknown>>("SELECT * FROM reviews WHERE id = ?", [id]);
  return row ? mapReviewRow(row) : null;
}

export async function deleteReviewById(id: number): Promise<boolean> {
  const exec = await getExecutor();
  const res = await exec.run("DELETE FROM reviews WHERE id = ?", [id]);
  return res.changes > 0;
}

// ---------- Database Backup & Recovery ----------

export async function exportDatabaseSnapshot() {
  const [products, videos, verification, siteContent, orders, enquiries, reviews] =
    await Promise.all([
      getProducts(),
      getPreparationVideos(),
      getVerificationConfig(),
      getSiteContent(),
      getOrders(),
      getEnquiries(),
      getAllReviews(),
    ]);

  return {
    exportedAt: new Date().toISOString(),
    version: 1,
    products,
    videos,
    verification,
    siteContent,
    orders,
    enquiries,
    reviews,
  };
}

export async function restoreDatabaseSnapshot(snapshot: Record<string, unknown>) {
  if (Array.isArray(snapshot.products)) {
    for (const p of snapshot.products) {
      if (p && typeof p === "object" && "id" in p && "name" in p) {
        await upsertProduct(p as MustardProduct);
      }
    }
  }
  if (Array.isArray(snapshot.videos)) {
    for (const v of snapshot.videos) {
      if (v && typeof v === "object" && "id" in v && "videoUrl" in v) {
        await upsertPreparationVideo(v as PreparationVideoItem);
      }
    }
  }
  if (snapshot.verification && typeof snapshot.verification === "object") {
    await updateVerificationConfig(snapshot.verification as VerificationConfig);
  }
  if (snapshot.siteContent && typeof snapshot.siteContent === "object") {
    await updateSiteContent(snapshot.siteContent as Omit<SiteContent, "updatedAt">);
  }
}
