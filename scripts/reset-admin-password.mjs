import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { DatabaseSync } from "node:sqlite";

const PBKDF2_ITERATIONS = 100_000;

function toHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSaltHex(byteLength = 16) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const saltBytes = new Uint8Array(saltHex.length / 2);
  for (let i = 0; i < saltBytes.length; i++) {
    saltBytes[i] = parseInt(saltHex.slice(i * 2, i * 2 + 2), 16);
  }
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes.buffer,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return toHex(new Uint8Array(derived));
}

async function main() {
  const dbPath = path.join(process.cwd(), "data", "millhouse.sqlite");
  if (!fs.existsSync(dbPath)) {
    console.error("Database not found at data/millhouse.sqlite. Start the app once first.");
    process.exit(1);
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const emailArg = (process.argv[2] || (await rl.question("Admin email: "))).trim().toLowerCase();
    const newPassword = process.argv[3] || (await rl.question("New password (min 12 chars): "));

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailArg)) {
      console.error("Invalid email address.");
      process.exit(1);
    }
    if (newPassword.length < 12) {
      console.error("Password must be at least 12 characters long.");
      process.exit(1);
    }

    const db = new DatabaseSync(dbPath);
    const salt = generateSaltHex(16);
    const hash = await hashPassword(newPassword, salt);
    const now = new Date().toISOString();

    const existing = db.prepare("SELECT id FROM admin_users WHERE email = ?").get(emailArg);
    if (existing) {
      db.prepare("UPDATE admin_users SET password_hash = ?, salt = ? WHERE id = ?").run(
        hash,
        salt,
        existing.id
      );
      db.prepare("DELETE FROM admin_sessions WHERE admin_id = ?").run(existing.id);
      console.log(`Password reset for ${emailArg}. All previous sessions were revoked.`);
    } else {
      db.prepare(
        "INSERT INTO admin_users (email, password_hash, salt, created_at) VALUES (?, ?, ?, ?)"
      ).run(emailArg, hash, salt, now);
      console.log(`Created admin user ${emailArg}.`);
    }
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
