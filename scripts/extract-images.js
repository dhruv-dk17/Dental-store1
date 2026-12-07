const cp = require("child_process");
const fs = require("fs");
const path = require("path");

const zipPath = "d:\\dental store\\ezgif-3c47d1ceeae5c768-jpg.zip";
const destDir = "d:\\dental store\\public\\hero-sequence";

console.log("Creating output directory:", destDir);
fs.mkdirSync(destDir, { recursive: true });

console.log("Extracting ZIP via native system tar utility...");
try {
  // tar -xf <zipPath> -C <destDir>
  cp.execSync(`tar -xf "${zipPath}" -C "${destDir}"`, { stdio: "inherit" });
  console.log("ZIP archive extracted successfully!");

  // List directory to verify frame count and naming format
  const files = fs.readdirSync(destDir).filter(f => f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".jpeg") || f.toLowerCase().endsWith(".png"));
  console.log(`Successfully verified ${files.length} frames inside destination.`);
  if (files.length > 0) {
    // Sort files naturally/alphabetically
    files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
    console.log("First 5 files sorted:", files.slice(0, 5));
    console.log("Last 5 files sorted:", files.slice(-5));
  } else {
    console.warn("WARNING: No image files found in destination directory! Scanning subdirectories...");
    // Sometimes tar extracts into a nested subfolder within the destination
    const allItems = fs.readdirSync(destDir);
    console.log("All direct root items in destination:", allItems);
  }
} catch (err) {
  console.error("System tar execution failed:", err.message);
  process.exit(1);
}
