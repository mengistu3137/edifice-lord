import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SOURCE_IMAGE = path.join(__dirname, "public", "logo.png");
const ICONS_DIR = path.join(__dirname, "public", "icons");

if (!fs.existsSync(SOURCE_IMAGE)) {
    console.error(`❌ Source image not found at: ${SOURCE_IMAGE}`);
    console.error("Please place your Beekan Bakery logo at frontend/public/logo.png first.");
    process.exit(1);
}

if (!fs.existsSync(ICONS_DIR)) {
    fs.mkdirSync(ICONS_DIR, { recursive: true });
}

// Icon configurations required by your PWA & browser
const iconTasks = [
    { name: "favicon-16x16.png", size: 16 },
    { name: "favicon-32x32.png", size: 32 },
    { name: "favicon-48x48.png", size: 48 },
    { name: "icon-64x64.png", size: 64 },
    { name: "icon-128x128.png", size: 128 },
    { name: "icon-256x256.png", size: 256 },
    { name: "android-chrome-192x192.png", size: 192 },
    { name: "android-chrome-512x512.png", size: 512 },
    { name: "apple-touch-icon.png", size: 180 },
];

async function generateIcons() {
    console.log("🚀 Generating Beekan Bakery PWA and browser icons...");

    // 1. Generate standard square icons
    for (const icon of iconTasks) {
        const dest = path.join(ICONS_DIR, icon.name);
        await sharp(SOURCE_IMAGE)
            .resize(icon.size, icon.size, {
                fit: "contain",
                background: { r: 255, g: 255, b: 255, alpha: 0 },
            })
            .png()
            .toFile(dest);
        console.log(`  ✔ Generated: ${icon.name} (${icon.size}x${icon.size})`);
    }

    // 2. Generate Android Maskable Icons (Requires 10-15% safe padding with solid background)
    const maskableTasks = [
        { name: "maskable-icon-192x192.png", size: 192, padSize: 150 },
        { name: "maskable-icon-512x512.png", size: 512, padSize: 410 },
    ];

    for (const mask of maskableTasks) {
        const dest = path.join(ICONS_DIR, mask.name);
        const innerBuffer = await sharp(SOURCE_IMAGE)
            .resize(mask.padSize, mask.padSize, {
                fit: "contain",
                background: { r: 255, g: 255, b: 255, alpha: 0 },
            })
            .toBuffer();

        await sharp({
            create: {
                width: mask.size,
                height: mask.size,
                channels: 4,
                background: "#ffffff",
            },
        })
            .composite([{ input: innerBuffer, gravity: "center" }])
            .png()
            .toFile(dest);

        console.log(`  ✔ Generated Maskable: ${mask.name}`);
    }

    // 3. Generate Social Share OpenGraph Image (1200x630)
    const ogDest = path.join(__dirname, "public", "icons", "og-image.png");
    const logoForOg = await sharp(SOURCE_IMAGE)
        .resize(400, 400, {
            fit: "contain",
            background: { r: 255, g: 255, b: 255, alpha: 0 },
        })
        .toBuffer();

    await sharp({
        create: {
            width: 1200,
            height: 630,
            channels: 4,
            background: "#0f172a", // Sleek dark brand canvas
        },
    })
        .composite([{ input: logoForOg, gravity: "center" }])
        .png()
        .toFile(ogDest);

    console.log("  ✔ Generated OpenGraph Card: og-image.png (1200x630)");
    console.log("\n✨ All Beekan Bakery icons successfully replaced!");
}

generateIcons().catch((err) => {
    console.error("Failed to generate icons:", err);
    process.exit(1);
});