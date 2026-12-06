import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const src = join(root, 'public', 'images', 'radhe-krishana-logo.png')

// Logo is 826x302. Krishna circle is on the left ~302x302 area.
// Crop: left portion (square) = first 302px width, full 302px height

async function main() {
  const meta = await sharp(src).metadata()
  console.log('Original:', meta.width, 'x', meta.height)

  const cropSize = meta.height  // 302 — square from left side

  // 1. Crop Krishna circle from logo (left square portion)
  const square512 = await sharp(src)
    .extract({ left: 0, top: 0, width: cropSize, height: cropSize })
    .resize(512, 512, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer()

  // 2. Save as icon-512.png (used for apple-touch-icon and og image)
  writeFileSync(join(root, 'public', 'icon-512.png'), square512)
  console.log('✅ icon-512.png created')

  // 3. 192x192 for android/manifest
  const square192 = await sharp(square512)
    .resize(192, 192)
    .png()
    .toBuffer()
  writeFileSync(join(root, 'public', 'icon-192.png'), square192)
  console.log('✅ icon-192.png created')

  // 4. 32x32 for favicon.ico (ICO with PNG inside)
  const icon32 = await sharp(square512)
    .resize(32, 32)
    .png()
    .toBuffer()

  // Build ICO file wrapping the 32x32 PNG
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)  // ICO type
  header.writeUInt16LE(1, 4)  // 1 image

  const dir = Buffer.alloc(16)
  dir.writeUInt8(32, 0)  // width
  dir.writeUInt8(32, 1)  // height
  dir.writeUInt8(0, 2)
  dir.writeUInt8(0, 3)
  dir.writeUInt16LE(1, 4)
  dir.writeUInt16LE(32, 6)
  dir.writeUInt32LE(icon32.length, 8)
  dir.writeUInt32LE(22, 12)  // offset = 6 + 16

  const ico = Buffer.concat([header, dir, icon32])
  writeFileSync(join(root, 'src', 'app', 'favicon.ico'), ico)
  console.log('✅ favicon.ico updated (32x32 Krishna icon)')

  // 5. Also save as apple-touch-icon (180x180)
  const apple180 = await sharp(square512)
    .resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toBuffer()
  writeFileSync(join(root, 'public', 'apple-touch-icon.png'), apple180)
  console.log('✅ apple-touch-icon.png created (180x180)')

  console.log('\nAll favicon files ready!')
}

main().catch(e => { console.error(e); process.exit(1) })
