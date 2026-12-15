/**
 * Lossy-but-safe compression for source art and atlas sheets.
 * Preserves dimensions and alpha. Re-run generateAssets after compressing images/.
 */
const fs = require("fs").promises;
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "../src/assets");

async function walk(dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full, out);
    } else if (/\.(png|jpe?g)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

async function compressFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const input = await fs.readFile(filePath);
  const before = input.length;

  let output;
  if (ext === ".jpg" || ext === ".jpeg") {
    output = await sharp(input).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  } else {
    // PNG with palette quantization keeps alpha; quality ~80 is a good UI tradeoff.
    output = await sharp(input)
      .png({
        quality: 80,
        compressionLevel: 9,
        palette: true,
        effort: 7,
      })
      .toBuffer();
  }

  // Only replace if we actually shrunk the file.
  if (output.length < before) {
    await fs.writeFile(filePath, output);
    return { file: filePath, before, after: output.length };
  }
  return { file: filePath, before, after: before, skipped: true };
}

async function compressDirs(dirs) {
  const results = [];
  for (const dir of dirs) {
    const files = await walk(dir);
    for (const file of files) {
      try {
        results.push(await compressFile(file));
      } catch (err) {
        console.warn("Failed:", file, err.message);
      }
    }
  }
  return results;
}

function summarize(results, label) {
  const before = results.reduce((s, r) => s + r.before, 0);
  const after = results.reduce((s, r) => s + r.after, 0);
  const saved = before - after;
  console.log(
    `${label}: ${(before / 1024 / 1024).toFixed(2)} MB → ${(after / 1024 / 1024).toFixed(2)} MB (saved ${(saved / 1024 / 1024).toFixed(2)} MB)`,
  );
}

async function main() {
  const mode = process.argv[2] || "sources";

  if (mode === "sources") {
    const results = await compressDirs([
      path.join(ROOT, "images"),
      path.join(ROOT, "uncompressed"),
    ]);
    summarize(results, "sources");
  } else if (mode === "atlases") {
    const results = await compressDirs([path.join(ROOT, "atlas")]);
    summarize(results, "atlases");
  } else {
    console.error('Usage: node CompressImages.js [sources|atlases]');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
