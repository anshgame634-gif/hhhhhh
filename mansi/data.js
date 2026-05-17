/* ===========================================================
   Smart Art Gallery — Data
   Categories + product catalog. All artwork "images" are
   generated via SVG (renderArt) so no external images are used.
   You can replace `image: null` with a path like "images/x.jpg"
   later and the renderer will use it automatically.
   =========================================================== */
const CATEGORIES = [
  {
    id: "original",
    name: "Original",
    tagline: "Hand-signed first editions",
    description: "One-of-a-kind originals straight from the artist's studio — each piece bears a personal signature and certificate of authenticity.",
    palette: ["#5C1A1B", "#C8A96B", "#F8F4EE"],
    style: "brushstrokes"
  },
  {
    id: "old",
    name: "Old",
    tagline: "Heritage from past centuries",
    description: "Aged masterpieces with timeless character — restored, archived, and ready to anchor a room with history.",
    palette: ["#6b4423", "#a08054", "#e8dcc4"],
    style: "landscape"
  },
  {
    id: "antique",
    name: "Antique",
    tagline: "Rare collectible artifacts",
    description: "Museum-grade antiques sourced from private estates — gilded frames, hand-painted ceramics, ornate sculptural works.",
    palette: ["#3E0F10", "#C8A96B", "#2E2E2E"],
    style: "ornate"
  },
  {
    id: "modern",
    name: "Modern",
    tagline: "Contemporary statements",
    description: "Bold geometry, clean palettes, and confident form — modern art for a modern home.",
    palette: ["#1a1a1a", "#C8A96B", "#F8F4EE"],
    style: "geometric"
  },
  {
    id: "abstract",
    name: "Abstract",
    tagline: "Emotion in pure form",
    description: "Color, gesture, and movement — abstract works that invite interpretation and reward a second look.",
    palette: ["#5C1A1B", "#E0C68C", "#2E2E2E"],
    style: "abstract"
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Curator-selected investment pieces",
    description: "Our highest tier — limited editions, blue-chip names, and pieces with proven provenance.",
    palette: ["#3E0F10", "#C8A96B", "#FFFDF9"],
    style: "gilded"
  }
];
/* Helper to build product entries quickly */
const mk = (id, name, price, desc, palette, style) => ({
  id, name, price, desc, palette, style, image: null
});
const PRODUCTS = {
  original: [
    mk("o1","Crimson Solitude", 1850, "Oil on linen — a contemplative study in deep reds and warm earth tones.", ["#5C1A1B","#C8A96B","#F8F4EE"], "brushstrokes"),
    mk("o2","Morning Whisper", 1420, "Soft acrylic study capturing the first light over still water.", ["#a08054","#e8dcc4","#5C1A1B"], "landscape"),
    mk("o3","Velvet Bloom", 2100, "Hand-signed floral original with textured impasto detailing.", ["#5C1A1B","#E0C68C","#FFFDF9"], "floral"),
    mk("o4","Ink & Embers", 1680, "Mixed-media piece — sumi ink layered with gold leaf accents.", ["#1a1a1a","#C8A96B","#F8F4EE"], "abstract"),
    mk("o5","Quiet Cathedral", 2450, "Architectural original in muted burgundy and bone.", ["#3E0F10","#C8A96B","#EFE7DA"], "geometric"),
    mk("o6","Letters from Vienna", 1290, "Intimate portrait sketch, charcoal on aged cream paper.", ["#2E2E2E","#a08054","#F8F4EE"], "portrait")
  ],
  old: [
    mk("g1","Tuscan Hillside, 1894", 3200, "Late 19th-century pastoral landscape, restored canvas.", ["#6b4423","#a08054","#e8dcc4"], "landscape"),
    mk("g2","The Old Harbor", 2780, "Maritime oil painting with original gallery seal.", ["#2c3e50","#a08054","#e8dcc4"], "landscape"),
    mk("g3","Lady in Lace", 4100, "Edwardian portrait — sitter unknown, exquisite craftsmanship.", ["#6b4423","#C8A96B","#F8F4EE"], "portrait"),
    mk("g4","Vineyard at Dusk", 2950, "Atmospheric work from a small Provençal estate sale.", ["#5C1A1B","#a08054","#E0C68C"], "landscape"),
    mk("g5","Still Life with Pears", 1980, "Classical still life, oil on board, c. 1910.", ["#a08054","#e8dcc4","#5C1A1B"], "floral")
  ],
  antique: [
    mk("a1","Gilded Cherub Frame", 4500, "Carved giltwood frame with original 18th-century miniature.", ["#3E0F10","#C8A96B","#2E2E2E"], "ornate"),
    mk("a2","Imperial Vase Study", 3800, "Hand-painted porcelain on plinth, signed underside.", ["#5C1A1B","#C8A96B","#FFFDF9"], "ornate"),
    mk("a3","Bronze Equestrian", 6200, "Small-scale bronze, patinated, late 19th century.", ["#2E2E2E","#a08054","#C8A96B"], "ornate"),
    mk("a4","Iconographic Triptych", 5400, "Hand-gilded religious triptych, hinged panels.", ["#3E0F10","#C8A96B","#F8F4EE"], "ornate"),
    mk("a5","Rococo Mirror Study", 3950, "Painting of a Rococo interior, ornate frame included.", ["#5C1A1B","#E0C68C","#2E2E2E"], "ornate"),
    mk("a6","Heraldic Crest", 2890, "Carved and painted family crest on oak panel.", ["#3E0F10","#C8A96B","#1a1a1a"], "ornate")
  ],
  modern: [
    mk("m1","Blockform No.04", 1450, "Bold geometric composition in graphite and gold.", ["#1a1a1a","#C8A96B","#F8F4EE"], "geometric"),
    mk("m2","Concrete Sun", 1290, "Minimalist circular study on raw linen.", ["#2E2E2E","#C8A96B","#EFE7DA"], "geometric"),
    mk("m3","Parallel Lines", 980, "Quiet linear study — meditative and clean.", ["#1a1a1a","#5C1A1B","#F8F4EE"], "geometric"),
    mk("m4","Atrium", 1720, "Architectural composition, ink and acrylic on board.", ["#2E2E2E","#a08054","#F8F4EE"], "geometric"),
    mk("m5","Glasshouse", 1580, "Soft modernist interior, layered washes.", ["#5C1A1B","#E0C68C","#FFFDF9"], "geometric"),
    mk("m6","Mono Field", 1150, "Single-color field with a single break of gold.", ["#1a1a1a","#C8A96B","#1a1a1a"], "geometric")
  ],
  abstract: [
    mk("b1","Inner Tide", 1380, "Gestural acrylic in deep crimson and bone.", ["#5C1A1B","#E0C68C","#2E2E2E"], "abstract"),
    mk("b2","Slow Drift", 1190, "Layered washes that evoke fog and distance.", ["#a08054","#e8dcc4","#5C1A1B"], "abstract"),
    mk("b3","Spark / Stay", 1620, "High-contrast abstract — calm meets sudden gold.", ["#1a1a1a","#C8A96B","#F8F4EE"], "abstract"),
    mk("b4","Quiet Riot", 1990, "Dense, energetic composition — large statement piece.", ["#3E0F10","#C8A96B","#FFFDF9"], "abstract"),
    mk("b5","After the Rain", 1340, "Soft, watery abstract in muted earth tones.", ["#6b4423","#E0C68C","#EFE7DA"], "abstract"),
    mk("b6","Crimson Verse", 1780, "Poetic gestural work, signed verso.", ["#5C1A1B","#C8A96B","#1a1a1a"], "abstract")
  ],
  premium: [
    mk("p1","Maison Rouge — Limited", 8400, "Limited-edition signed print, 4 of 12 worldwide.", ["#3E0F10","#C8A96B","#FFFDF9"], "gilded"),
    mk("p2","Atelier Noir", 9600, "Investment-grade gallery piece with provenance.", ["#1a1a1a","#C8A96B","#2E2E2E"], "gilded"),
    mk("p3","La Dorée", 7200, "Gold-leaf original, sealed and framed in oak.", ["#5C1A1B","#C8A96B","#F8F4EE"], "gilded"),
    mk("p4","Heritage Folio", 12500, "Curator-assembled folio of three matching works.", ["#3E0F10","#C8A96B","#E0C68C"], "gilded"),
    mk("p5","Velluto", 6800, "Velvet-textured original with gilded border.", ["#5C1A1B","#E0C68C","#FFFDF9"], "gilded"),
    mk("p6","Solitaire d'Or", 10800, "Single-figure study, gold-leaf accents, museum mount.", ["#3E0F10","#C8A96B","#1a1a1a"], "gilded")
  ]
};
/* Quick lookup */
function getProduct(id){
  for (const cat in PRODUCTS){
    const found = PRODUCTS[cat].find(p => p.id === id);
    if (found) return { ...found, category: cat };
  }
  return null;
}
function getCategory(id){ return CATEGORIES.find(c => c.id === id); }