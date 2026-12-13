const fs = require('node:fs/promises')
const sharp = require('sharp')

// Simple letterforms keep the mark legible in a 16px browser tab.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="14" fill="#F5BF3D"/><text x="47" y="63" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="40" font-weight="900" letter-spacing="-3" fill="#111111">T&amp;T</text></svg>`
async function main() {
  await fs.writeFile('public/favicon-v3.svg', svg + '\n')
  const sizes = [16, 32, 48, 96]
  const pngs = []
  for (const size of sizes) {
    const png = await sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer()
    await fs.writeFile(`public/favicon-v3-${size}.png`, png)
    pngs.push(png)
  }
  // ICO directory followed by PNG frames for legacy browsers/bookmarks.
  const header = Buffer.alloc(6 + 16 * sizes.length)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(sizes.length, 4)
  let offset = header.length
  pngs.forEach((png, index) => {
    const entry = 6 + index * 16
    header[entry] = sizes[index]
    header[entry + 1] = sizes[index]
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })
  await fs.writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]))
  await sharp(Buffer.from(svg), { density: 384 }).resize(384, 384).png().toFile('/tmp/tap-toast-favicon-preview.png')
}
main().catch(error => { console.error(error); process.exit(1) })
