import { getCloudflareEnv } from "./cloudflare-env";

export type MediaKind = "image" | "video" | "report";

const ALLOWED_EXTENSIONS: Record<MediaKind, Set<string>> = {
  image: new Set([".jpg", ".jpeg", ".png", ".webp", ".svg"]),
  video: new Set([".mp4", ".webm", ".mov"]),
  report: new Set([".pdf"]),
};

const MAX_BYTES: Record<MediaKind, number> = {
  image: 10 * 1024 * 1024, // 10 MB
  video: 100 * 1024 * 1024, // 100 MB
  report: 15 * 1024 * 1024, // 15 MB
};

const BUILT_IN_IMAGES = [
  "hero-oils.jpg",
  "oil-pouring.jpg",
  "culinary-pairing.jpg",
  "mustard-oil.jpg",
  "yellow-mustard-oil.jpg",
  "groundnut-oil.jpg",
  "coconut-oil.jpg",
  "sesame-oil.jpg",
  "almond-oil.jpg",
  "black-seed-oil.jpg",
  "flaxseed-oil.jpg",
  "castor-oil.jpg",
];

function sanitizeBaseName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "asset"
  );
}

function getExtension(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot >= 0 ? filename.slice(dot).toLowerCase() : "";
}

function getBaseWithoutExt(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot >= 0 ? filename.slice(0, dot) : filename;
}

interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string } }
  ): Promise<unknown>;
  list(options?: { prefix?: string }): Promise<{ objects?: { key: string }[] }>;
}

async function getR2Bucket(): Promise<R2BucketLike | null> {
  const env = getCloudflareEnv();
  if (env && env.MEDIA_BUCKET && typeof (env.MEDIA_BUCKET as R2BucketLike).put === "function") {
    return env.MEDIA_BUCKET as R2BucketLike;
  }
  return null;
}

export async function saveUploadedMedia(
  file: File,
  kind: MediaKind
): Promise<{ url: string; filename: string; size: number }> {
  const ext = getExtension(file.name);
  if (!ALLOWED_EXTENSIONS[kind].has(ext)) {
    throw new Error(
      `Unsupported ${kind} format "${ext}". Allowed: ${Array.from(ALLOWED_EXTENSIONS[kind]).join(", ")}`
    );
  }

  if (file.size <= 0 || file.size > MAX_BYTES[kind]) {
    throw new Error(
      `File size must be between 1 byte and ${Math.round(MAX_BYTES[kind] / (1024 * 1024))} MB.`
    );
  }

  const subDir = kind === "image" ? "images" : kind === "video" ? "videos" : "reports";
  const base = sanitizeBaseName(getBaseWithoutExt(file.name));
  const uniqueFilename = `${base}-${Date.now()}${ext}`;
  const arrayBuffer = await file.arrayBuffer();

  const r2 = await getR2Bucket();
  if (r2) {
    const objectKey = `uploads/${subDir}/${uniqueFilename}`;
    await r2.put(objectKey, arrayBuffer, {
      httpMetadata: { contentType: file.type || "application/octet-stream" },
    });
    const baseUrl = process.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
    const publicUrl = baseUrl ? `${baseUrl}/${objectKey}` : `/api/media/${objectKey}`;
    return { url: publicUrl, filename: uniqueFilename, size: file.size };
  }

  if (getCloudflareEnv() !== undefined) {
    throw new Error(
      "Cloudflare R2 bucket (MEDIA_BUCKET) is not configured. Enable R2 in Cloudflare Dashboard and bind MEDIA_BUCKET in wrangler.jsonc."
    );
  }

  // Local Node.js filesystem fallback for development
  const fs = await import(/* webpackIgnore: true */ "node:fs");
  const path = await import(/* webpackIgnore: true */ "node:path");
  const targetDir = path.join(process.cwd(), "public", "uploads", subDir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, uniqueFilename), Buffer.from(arrayBuffer));

  return {
    url: `/uploads/${subDir}/${uniqueFilename}`,
    filename: uniqueFilename,
    size: file.size,
  };
}

export async function listProjectImages(): Promise<
  { url: string; name: string; source: "built-in" | "uploaded" }[]
> {
  const results: { url: string; name: string; source: "built-in" | "uploaded" }[] =
    BUILT_IN_IMAGES.map((name) => ({
      url: `/images/${name}`,
      name,
      source: "built-in",
    }));

  const r2 = await getR2Bucket();
  if (r2) {
    try {
      const listed = await r2.list({ prefix: "uploads/images/" });
      for (const obj of listed.objects || []) {
        const name = obj.key.split("/").pop() || obj.key;
        const baseUrl = process.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
        results.push({
          url: baseUrl ? `${baseUrl}/${obj.key}` : `/api/media/${obj.key}`,
          name,
          source: "uploaded",
        });
      }
    } catch {
      // Ignore R2 list errors
    }
    return results;
  }

  try {
    const fs = await import(/* webpackIgnore: true */ "node:fs");
    const path = await import(/* webpackIgnore: true */ "node:path");
    const uploadedDir = path.join(process.cwd(), "public", "uploads", "images");
    if (fs.existsSync(uploadedDir)) {
      for (const entry of fs.readdirSync(uploadedDir)) {
        const ext = getExtension(entry);
        if (ALLOWED_EXTENSIONS.image.has(ext)) {
          results.push({ url: `/uploads/images/${entry}`, name: entry, source: "uploaded" });
        }
      }
    }
  } catch {
    // Ignore outside Node runtime
  }

  return results;
}
