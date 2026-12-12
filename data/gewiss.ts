import type { Product } from "./products.static";

function item(
  sku: string,
  family: string,
  category: string,
  name: string,
  description: string,
  featured = false,
): Product {
  return {
    sku,
    brand: "Gewiss",
    slug: sku.toLowerCase(),
    category,
    name,
    description,
    image: `/products/gewiss/${sku}.jpg`,
    source: `https://www.gewiss.com/ww/en/products/product.${family}.${sku}`,
    featured,
  };
}

const industry = "industriale";
const boxes = "kuti-shperndarese";

function connector(
  sku: string,
  type: string,
  poles: string,
  amps: number,
  blue = false,
) {
  const voltage = blue ? "200–250 V" : "380–415 V";
  return item(
    sku,
    "1000002.1000073",
    industry,
    `${type} ${amps} A · ${poles}`,
    `Seria IEC 309 HP, ${voltage}, 50/60 Hz. Mbrojtje IP44/IP54, kontakte me vida dhe trup ${blue ? "blu" : "i kuq"}.`,
  );
}

function distribution(sku: string, modules: number, rows = 1) {
  return item(
    sku,
    "1000002.1000085",
    boxes,
    `Kuti shpërndarëse IP55 · ${modules} module`,
    `Kuti për montim mbi mur, me ${rows} ${rows === 1 ? "rresht" : "rreshta"} nga ${modules / rows} module. Me pika të shënuara për hapjet e kabllove dhe vend për bllok lidhës.`,
    modules === 12,
  );
}

function junction(sku: string, dimensions: string, ip = "IP55") {
  return item(
    sku,
    "1000002.1000088",
    boxes,
    `Kuti derivacioni ${ip} · ${dimensions} mm`,
    `Kuti gri për montim mbi mur me hyrje për kabllo dhe kapak ${ip === "IP44" ? "me shtypje" : "me vida"}. Përmasat e brendshme janë ${dimensions} mm.`,
  );
}

function flush(sku: string, dimensions: string) {
  return item(
    sku,
    "1000000.1000057",
    boxes,
    `Kuti inkaso · ${dimensions} mm`,
    `Kuti derivacioni për montim brenda murit me tulla. Kapak i bardhë RAL 9016${sku === "GW48006" ? " dhe shinë DIN" : ""}. Përmasat ${dimensions} mm.`,
  );
}

function terminal(sku: string, section: string) {
  return item(
    sku,
    "1000002.1000095",
    "automatika-siguresa",
    `Bllok lidhës 12 pole · ${section} mm²`,
    `Bllok lidhës modular prej polimeri me 12 pole. Seksioni maksimal i përçuesit fleksibël është ${section} mm².`,
  );
}

function ogBox(
  sku: string,
  modules: number,
  protection: "IP40" | "IP55" | "IP65",
  dimensions: string,
  style = protection === "IP40" ? "për mur" : "me kapak",
) {
  const capacity = modules === 1 ? "1 modul" : `${modules} module`;
  return {
    ipRating: protection,
    ...item(
      sku,
      "1000000.1000045",
      "sistemi-og",
      `Kuti OG ${style} · ${capacity} · ${protection}`,
      `Kuti Gewiss 27 COMBI për ${capacity} SYSTEM, gri RAL 7035. Përmasat e jashtme ${dimensions} mm. Shkalla e mbrojtjes ${protection}.`,
    ),
  };
}

function combinedOgBox(sku: string, din: number, dimensions: string) {
  return {
    ipRating: "IP40",
    ...item(
      sku,
      "1000000.1000045",
      "sistemi-og",
      `Kuti OG · ${din} DIN + ${din * 2} SYSTEM · IP40`,
      `Kuti e kombinuar Gewiss 27 COMBI për ${din} module DIN dhe ${din * 2} module SYSTEM. Ngjyrë gri RAL 7035, përmasa të jashtme ${dimensions} mm.`,
    ),
  };
}

export const gewissProducts: Product[] = [
  item(
    "GW64014",
    "1000002.1000075",
    industry,
    "Shpërndarës industrial 16 A · 400 V",
    "Shpërndarës i kuq me dy dalje 3P+N+E, mbrojtje IP67 dhe frekuencë 50/60 Hz.",
    true,
  ),
  item(
    "GW66404",
    "1000002.1000076",
    industry,
    "Prizë COMBIBLOC 16 A · 230 V",
    "Prizë industriale me bazë, 2P+E, IP44, pozicioni 6h.",
    true,
  ),
  item(
    "GW64010",
    "1000002.1000075",
    industry,
    "Shpërndarës industrial 16 A · 230 V",
    "Shpërndarës blu me dy dalje 2P+E, mbrojtje IP67 dhe frekuencë 50/60 Hz.",
  ),
  item(
    "GW66409",
    "1000002.1000076",
    industry,
    "Prizë COMBIBLOC 16 A · 400 V",
    "Prizë industriale me bazë, 3P+N+E, IP44, pozicioni 6h.",
  ),
  item(
    "GW62404",
    "1000002.1000073",
    industry,
    "Prizë muri industriale 16 A · 2P+E",
    "Prizë blu me kënd 10°, 200–250 V, IP44 dhe kontakte me vida.",
  ),
  item(
    "GW62409",
    "1000002.1000073",
    industry,
    "Prizë muri industriale 16 A · 3P+N+E",
    "Prizë e kuqe me kënd 10°, 380–415 V, IP44 dhe kontakte me vida.",
  ),
  connector("GW60004H", "Spinë industriale", "2P+E", 16, true),
  connector("GW60008H", "Spinë industriale", "3P+E", 16),
  connector("GW60009H", "Spinë industriale", "3P+N+E", 16),
  connector("GW60019H", "Spinë industriale", "3P+E", 32),
  connector("GW62004H", "Prizë portative", "2P+E", 16, true),
  connector("GW62008H", "Prizë portative", "3P+E", 16),
  connector("GW62009H", "Prizë portative", "3P+N+E", 16),
  connector("GW62019H", "Prizë portative", "3P+E", 32),
  item(
    "GW70005",
    "1000002.1000081",
    industry,
    "Ndërprerës rrotullues 3P · 32 A",
    "Ndërprerës izolues për tabelë elektrike me dorezë të kuqe që mund të kyçet. Gjerësi 4 module.",
  ),
  item(
    "GW70003",
    "1000002.1000081",
    industry,
    "Ndërprerës rrotullues 4P · 16 A",
    "Ndërprerës izolues për tabelë elektrike me dorezë të kuqe që mund të kyçet. Gjerësi 4 module.",
  ),
  distribution("GW40001", 4),
  distribution("GW40003", 8),
  distribution("GW40005", 12),
  distribution("GW40007", 24, 2),
  distribution("GW40009", 36, 2),
  junction("GW44003", "80×80×40", "IP44"),
  junction("GW44004", "100×100×50"),
  junction("GW44005", "120×80×50"),
  junction("GW44006", "150×110×70"),
  junction("GW44007", "190×140×70"),
  junction("GW44008", "240×190×90"),
  flush("GW48001", "92×92×45"),
  flush("GW48003", "118×96×70"),
  flush("GW48004", "152×98×70"),
  flush("GW48005", "160×130×70"),
  flush("GW48006", "196×152×75"),
  terminal("GW44601", "2,5"),
  terminal("GW44602", "4"),
  terminal("GW44603", "10"),
  ogBox("GW27001", 1, "IP40", "66×82×55"),
  ogBox("GW27041", 1, "IP55", "66×82×65"),
  ogBox("GW27002", 2, "IP40", "66×82×55"),
  ogBox("GW27042", 2, "IP55", "66×82×65"),
  ogBox("GW27003", 3, "IP40", "99×82×55"),
  ogBox("GW27043", 3, "IP55", "99×82×65"),
  ogBox("GW27004", 4, "IP40", "132×82×55"),
  ogBox("GW27044", 4, "IP55", "132×82×65"),
  ogBox("GW27005", 6, "IP40", "198×82×55", "horizontale"),
  ogBox("GW27006", 8, "IP40", "231×82×55", "horizontale"),
  ogBox("GW27007", 12, "IP40", "330×82×55", "horizontale"),
  ogBox("GW27008", 16, "IP40", "429×82×55", "horizontale"),
  ogBox("GW27021", 4, "IP40", "82×132×55", "vertikale"),
  ogBox("GW27022", 6, "IP40", "82×198×55", "vertikale"),
  ogBox("GW27023", 8, "IP40", "132×132×55", "vertikale"),
  ogBox("GW27024", 12, "IP40", "132×198×55", "vertikale"),
  ogBox("GW27051", 8, "IP55", "132×171×65", "vertikale me kapak"),
  ogBox("GW27052", 12, "IP55", "132×258×65", "vertikale me kapak"),
  ogBox("GW27056", 3, "IP55", "122×149×85", "për majë shtylle"),
  ogBox("GW27057", 3, "IP55", "122×164×85", "me mbajtëse për shtyllë"),
  ogBox("GW27062", 2, "IP65", "66×82×65", "me kapak transparent"),
  combinedOgBox("GW27071", 2, "132×132×95"),
  combinedOgBox("GW27072", 4, "231×132×95"),
  combinedOgBox("GW27073", 8, "429×132×95"),
];
