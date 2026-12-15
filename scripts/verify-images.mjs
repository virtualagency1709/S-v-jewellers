import fs from "fs";
import path from "path";

const filesToScan = [
  "src/data/products.ts",
  "src/data/categories.ts",
  "src/data/banners.ts",
];

const seen = new Map();
const duplicates = [];
const missingLocal = [];

const urlRegex = /"(https:\/\/[^"]+|\/images\/[^"]+)"/g;

for (const file of filesToScan) {
  const content = fs.readFileSync(file, "utf8");
  let match;
  while ((match = urlRegex.exec(content)) !== null) {
    const rawUrl = match[1];
    if (rawUrl.includes("plus.unsplash.com")) {
      duplicates.push({ url: rawUrl, firstIn: file, duplicateIn: "WATERMARKED_PLUS_URL" });
    }
    const normalized = rawUrl.split("?")[0];
    if (seen.has(normalized)) {
      duplicates.push({ url: normalized, firstIn: seen.get(normalized), duplicateIn: file });
    } else {
      seen.set(normalized, file);
    }

    if (rawUrl.startsWith("/images/")) {
      const diskPath = path.join(process.cwd(), "public", rawUrl.replace(/^\//, ""));
      if (!fs.existsSync(diskPath)) {
        missingLocal.push({ file, path: rawUrl });
      }
    }
  }
}

if (duplicates.length > 0 || missingLocal.length > 0) {
  console.error("IMAGE VERIFICATION FAILED!");
  if (duplicates.length) console.error("Duplicates:", duplicates);
  if (missingLocal.length) console.error("Missing local files:", missingLocal);
  process.exit(1);
}

console.log(`Image verification PASSED: ${seen.size} unique images checked, 0 duplicates, 0 missing files.`);
