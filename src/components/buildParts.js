// The sample shop is drawn on a 760 x 560 stage. Each part has one place on
// the website and one in the app; buildTimeline.js moves it between the two.
export const STAGE = { width: 760, height: 560 }

export const FRAME = {
  web: { left: 0, top: 30, width: 760, height: 500, borderRadius: 18 },
  app: { left: 242, top: 6, width: 276, height: 548, borderRadius: 40 },
}

const card = (n, name, price, tint, tin) => ({
  name: `card-${n}`,
  kind: 'card',
  content: { name, price, tint, tin },
  web: { x: 24 + n * 182, y: 326, width: 166, height: 184 },
  app: { x: 256 + (n % 2) * 129, y: n < 2 ? 228 : 362, z: 5, scale: 0.717 },
  lift: 18,
})

export const PARTS = [
  { name: 'brand', kind: 'brand', web: { x: 26, y: 76 }, app: { x: 260, y: 34, scale: 0.86 }, lift: 10 },
  { name: 'links', kind: 'links', web: { x: 470, y: 80, width: 266 }, app: { x: 440, y: 40, scale: 0.6, opacity: 0 }, lift: 10 },
  { name: 'banner', kind: 'banner', web: { x: 24, y: 120, width: 712, height: 190 }, app: { x: 256, y: 72, width: 248, height: 148 }, lift: 0 },
  { name: 'headline', kind: 'headline', web: { x: 52, y: 148 }, app: { x: 272, y: 90, scale: 0.56 }, lift: 22 },
  { name: 'button', kind: 'button', web: { x: 52, y: 246 }, app: { x: 272, y: 158, scale: 0.8 }, lift: 30 },
  { name: 'tin', kind: 'tin', web: { x: 530, y: 104, width: 150, height: 200 }, app: { x: 402, y: 84, scale: 0.62 }, lift: 55 },
  card(0, 'Black tea', '₹180', '#F6D9CB', ['#C8452F', '#8F2B1B']),
  card(1, 'Cardamom', '₹220', '#D8E9DC', ['#2F8F63', '#1B5F40']),
  card(2, 'Ginger', '₹210', '#F8E7B9', ['#E3A21A', '#A97309']),
  card(3, 'White tea', '₹340', '#D7E3F6', ['#3F6FC4', '#264A8C']),
]
