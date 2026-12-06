export const AMAZON_TAG_US = "curtainyardage-20";
export const AMAZON_TAG_ES = "curtainyardage-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: "rod" | "lining" | "rings" | "pleat" | "sewing" | "fabric";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  bestFor?: string;
  priceTier?: "$" | "$$" | "$$$";
  pros?: string[];
  cons?: string[];
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & International (US): amazon.com with tag=curtainyardage-20
 * - Spain (ES): amazon.es with tag=curtainyardage-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is in Spain/Europe or the US/Americas.
 * Defaults to US for US-focused curtainyardage.com audience.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  UMBRA_TWILIGHT_ROD: {
    id: "umbra-twilight-rod",
    badge: "Best Overall Blackout Rod",
    title: "Umbra Twilight Wrap-Around Room Darkening Curtain Rod (1-Inch)",
    subtitle:
      "Curved return brackets sit flush against the wall to block side light gaps around blackout-lined panels.",
    features: [
      "Supports up to 22 lbs of heavy lined linen or velvet drapery",
      "Wrap-around design eliminates side halo light leaks",
      "Available in Matte Black, Brass, Nickel, and Bronze (48–88\" & 88–144\")",
    ],
    categoryType: "rod",
    queryUS: "Umbra Twilight Room Darkening Curtain Rod 1 inch",
    queryES: "Umbra Twilight barra cortina opaca",
    ctaLabel: "Check Price on Amazon",
    bestFor: "Blackout Bedrooms",
    priceTier: "$$",
    pros: ["Eliminates side light gaps", "Sturdy 1-inch steel tube", "Easy wall-mount brackets"],
    cons: ["Not designed for clip rings near the curved ends"],
  },

  HEAVY_DUTY_1_INCH_ROD: {
    id: "heavy-duty-1-inch-rod",
    badge: "Best Heavyweight Span",
    title: "1-Inch Heavy-Duty Telescoping Drapery Rod with Center Support Brackets",
    subtitle:
      "Thick 0.8mm steel wall thickness prevents bowing on wide 96-inch to 144-inch sliding glass doors.",
    features: [
      "Rated up to 35 lbs for double-lined pinch pleat curtains",
      "Includes heavy drywall anchors and reinforced center bracket",
      "Smooth telescoping splice sleeves prevent ring snagging",
    ],
    categoryType: "rod",
    queryUS: "1 inch heavy duty telescoping curtain rod 72 144 inch",
    queryES: "barra cortina extensible 25mm resistente",
    ctaLabel: "Check Price on Amazon",
    bestFor: "Wide Windows & Patio Doors",
    priceTier: "$$",
    pros: ["Minimal sag across wide spans", "High weight capacity", "Clean finial options"],
    cons: ["Requires stud or toggle bolt mounting for max load"],
  },

  DOUBLE_CURTAIN_ROD: {
    id: "double-curtain-rod",
    badge: "Best Layered Drapery Rod",
    title: "Heavy-Duty Double Curtain Rod Set (1\" Front + 5/8\" Sheer Back Rod)",
    subtitle:
      "Hang sheer privacy curtains on the back rod and full blackout panels on the front rod.",
    features: [
      "Dual-bracket spacing keeps sheer and blackout layers from tangling",
      "Ideal for 2x fullness front panels over 1.5x fullness sheers",
      "Available in Matte Black, Champagne Gold, and Satin Nickel",
    ],
    categoryType: "rod",
    queryUS: "heavy duty double curtain rod set 1 inch matte black",
    queryES: "barra cortina doble 25mm resistente",
    ctaLabel: "View Double Rods on Amazon",
    bestFor: "Layered Sheers + Blackout",
    priceTier: "$$",
    pros: ["Day-to-night light control", "Strong front/back separation"],
    cons: ["Projects further from the wall (5.5–6.5 inches)"],
  },

  TRAVERSE_CEILING_TRACK: {
    id: "traverse-ceiling-track",
    badge: "Best Ceiling & Bay Track",
    title: "Heavy-Duty Aluminum Ceiling & Wall Mount Curtain Track System",
    subtitle:
      "Quiet ball-bearing gliders handle tall 108-inch pinch pleat curtains and bendable bay-window layouts.",
    features: [
      "Smooth whisper-quiet carriers for heavy lined drapery",
      "Flush ceiling mount creates floor-to-ceiling architectural height",
      "Cut-to-length aluminum rails with joiner connectors",
    ],
    categoryType: "rod",
    queryUS: "heavy duty aluminum ceiling curtain track system gliders",
    queryES: "riel cortina techo aluminio resistente",
    ctaLabel: "Check Track on Amazon",
    bestFor: "Floor-to-Ceiling & Bay Windows",
    priceTier: "$$$",
    pros: ["Zero center-bracket obstruction", "Effortless gliding for heavy panels"],
    cons: ["Requires precise ceiling joist or anchor spacing"],
  },

  ROCLON_BLACKOUT_LINING: {
    id: "roclon-blackout-lining",
    badge: "Gold Standard Blackout Lining",
    title: "Roc-Lon 3-Pass Thermal Blackout Drapery Lining Fabric (54\" Wide by the Yard)",
    subtitle:
      "Triple-coated foam-backed cotton-poly lining blocks 100% of sunlight and reduces window heat transfer.",
    features: [
      "54-inch standard width matches US drapery face fabrics",
      "Blocks UV rays to prevent expensive linen or silk from fading",
      "Machine-washable and crisp enough for clean blind-stitch hems",
    ],
    categoryType: "lining",
    queryUS: "Roc-Lon 3 pass blackout drapery lining fabric by the yard 54 inch",
    queryES: "tela forro opaco blackout cortinas por metros",
    ctaLabel: "Check Yardage Price on Amazon",
    bestFor: "100% Light Blocking",
    priceTier: "$$",
    pros: ["True 100% blackout", "Adds luxurious body and weight", "Thermal insulation"],
    cons: ["Shows needle holes if ripped out and re-sewn"],
  },

  THERMAL_COTTON_SATEEN_LINING: {
    id: "thermal-cotton-sateen-lining",
    badge: "Best Breathable Light-Filtering Lining",
    title: "100% Cotton Sateen Drapery Lining Fabric (54\" Wide, Ivory / White)",
    subtitle:
      "Soft, supple sateen weave adds fullness and warmth without the stiffness of foam-backed blackout.",
    features: [
      "Drapes naturally into soft hourglass folds",
      "Protects face fabric from sun damage while keeping gentle daylight",
      "Ideal for living rooms, dining rooms, and Roman shades",
    ],
    categoryType: "lining",
    queryUS: "cotton sateen drapery lining fabric 54 inch by the yard",
    queryES: "tela forro raso algodon cortinas",
    ctaLabel: "View Sateen Lining on Amazon",
    bestFor: "Living Room Soft Drape",
    priceTier: "$$",
    pros: ["Soft luxury hand-feel", "Easy to press and blind-hem"],
    cons: ["Filters light rather than blocking 100%"],
  },

  CURTAIN_RINGS_CLIPS: {
    id: "curtain-rings-clips",
    badge: "Best Quiet-Glide Rings",
    title: "Heavy-Duty Metal Curtain Rings with Removable Clips (1.5\" Inner Diameter, 40-Pack)",
    subtitle:
      "Solid steel rings with tension alligator clips or eyelets for pinch-pleat drapery hooks.",
    features: [
      "1.5-inch inner diameter glides smoothly over 1-inch to 1.25-inch rods",
      "40-pack covers 2 to 4 full-width curtain panels",
      "Removable clips convert clip rings into pin-hook rings anytime",
    ],
    categoryType: "rings",
    queryUS: "heavy duty metal curtain rings with clips 1.5 inch 40 pack",
    queryES: "anillas cortina metalicas con pinzas 38mm pack",
    ctaLabel: "Check Rings on Amazon",
    bestFor: "Clip-On or Pleated Panels",
    priceTier: "$",
    pros: ["Strong clip tension", "Rust-resistant finish", "Versatile eyelet/clip design"],
    cons: ["Metal-on-metal needs wax or nylon-lined rings for total silence"],
  },

  PINCH_PLEAT_TAPE_KIT: {
    id: "pinch-pleat-tape-kit",
    badge: "Best DIY Pleat Header Kit",
    title: "4-Inch Deep Pinch Pleat Curtain Tape + 4-Prong Stainless Steel Hooks",
    subtitle:
      "Sew straight across the top of your panel and insert 4-prong hooks for custom workroom pleats.",
    features: [
      "Works for triple French pleats, double pleats, and box pleats",
      "Stiff woven buckram pocket holds crisp vertical pleats",
      "Stainless steel 4-prong hooks adjust slightly for height leveling",
    ],
    categoryType: "pleat",
    queryUS: "4 inch pinch pleat curtain tape with 4 prong stainless hooks",
    queryES: "cinta fruncidora cortinas 10cm con ganchos 4 puntas",
    ctaLabel: "View Pleat Kit on Amazon",
    bestFor: "Custom Pinch Pleats",
    priceTier: "$",
    pros: ["Workroom look with straight stitching", "Washable tape"],
    cons: ["Requires 2x to 2.5x fabric fullness"],
  },

  DRAPERY_WEIGHTS_AND_BUCKRAM: {
    id: "drapery-weights-and-buckram",
    badge: "Pro Workroom Secret",
    title: "4-Inch Crinoline Drapery Header Buckram + Covered Lead Hem Weights",
    subtitle:
      "Give DIY linen or cotton curtains crisp, tailored headers and weighted bottom corners that hang plumb.",
    features: [
      "4-inch sew-in buckram stiffener prevents header flop",
      "Fabric-covered corner weights keep seams hanging straight",
      "Essential for tall 96\" to 120\" floor-length panels",
    ],
    categoryType: "sewing",
    queryUS: "drapery header buckram 4 inch and curtain hem weights",
    queryES: "entretela cortinas 10cm y plomos bajos cortina",
    ctaLabel: "Check Workroom Supplies",
    bestFor: "Tailored Floor-Length Drapes",
    priceTier: "$",
    pros: ["Eliminates flared bottom corners", "Washable covered weights"],
    cons: ["Requires sewing into the mitered corner hem"],
  },

  GINGHER_SHEARS_TAPE: {
    id: "gingher-shears-tape",
    badge: "Best Cutting & Measuring Kit",
    title: "Gingher 8-Inch Knife-Edge Dressmaker Shears + 120-Inch Tailor Tape",
    subtitle:
      "Forged steel blades slice cleanly through thick linen, velvet, and blackout lining without jagged edges.",
    features: [
      "120-inch (10-foot) fiberglass tape measures tall ceiling-to-floor drops in one pass",
      "Precision-ground forged shears stay sharp across multi-window projects",
      "Essential pair for accurate pattern-repeat cutting",
    ],
    categoryType: "sewing",
    queryUS: "Gingher 8 inch dressmaker shears and 120 inch measuring tape",
    queryES: "tijeras sastre 20cm y cinta metrica 300cm",
    ctaLabel: "Check Sewing Tools on Amazon",
    bestFor: "Accurate Cutting & Measuring",
    priceTier: "$$",
    pros: ["Cuts multi-layer hems cleanly", "10-foot tape avoids splicing errors"],
    cons: ["Keep strictly for fabric—never cut paper"],
  },

  GROMMET_PRESS_KIT: {
    id: "grommet-press-kit",
    badge: "Best Grommet Top Kit",
    title: "1.6-Inch Snap-Together Curtain Grommets (40-Pack) + Grommet Header Tape",
    subtitle:
      "Create modern eyelet/grommet panels at home without an industrial punch press.",
    features: [
      "1.6-inch inner ring fits up to 1.25-inch decorative rods",
      "Matte Silver, Matte Black, and Antique Brass finishes",
      "Washable ABS snap rings won't rust or stain fabric",
    ],
    categoryType: "pleat",
    queryUS: "curtain grommets 1.6 inch snap together 40 pack with header tape",
    queryES: "ollaos cortina 40mm pack 40 con cinta",
    ctaLabel: "View Grommet Kits on Amazon",
    bestFor: "Modern Eyelet Curtains",
    priceTier: "$",
    pros: ["No special press tool needed", "Uniform wave folds"],
    cons: ["Needs 8 grommets per standard 54\" panel width"],
  },

  LINEN_BLEND_FABRIC: {
    id: "linen-blend-fabric",
    badge: "Top Drapery Face Fabric",
    title: "54-Inch Heavyweight Linen-Cotton Blend Drapery Fabric (by the Yard)",
    subtitle:
      "Slubbed natural weave with enough body to hold pleated folds and resist excessive wrinkling.",
    features: [
      "54-inch standard drapery bolt width",
      "Pre-washed linen-cotton blend reduces post-hem shrinkage",
      "Pairs cleanly with cotton sateen or 3-pass blackout lining",
    ],
    categoryType: "fabric",
    queryUS: "54 inch linen blend drapery curtain fabric by the yard",
    queryES: "tela lino algodon cortinas 140cm por metros",
    ctaLabel: "Browse Drapery Fabrics on Amazon",
    bestFor: "Living Rooms & Bedrooms",
    priceTier: "$$",
    pros: ["Timeless organic texture", "Less wrinkling than 100% pure linen"],
    cons: ["Order extra 1/2 yard if pre-washing before cutting"],
  },

  TOGGLE_ANCHORS_KIT: {
    id: "toggle-anchors-kit",
    badge: "Must-Have Drywall Hardware",
    title: "TOGGLER SNAPTOGGLE Heavy-Duty Drywall Anchors (1/4-20, 20-Pack)",
    subtitle:
      "Hold up to 265 lbs per anchor in 1/2-inch drywall when curtain brackets miss a wall stud.",
    features: [
      "Prevents heavy blackout curtain rods from pulling out of drywall",
      "Re-usable metal channel stays behind the wall",
      "Works in hollow drywall, plaster, and concrete block",
    ],
    categoryType: "rod",
    queryUS: "TOGGLER SNAPTOGGLE heavy duty drywall anchors 1/4 20",
    queryES: "tacos vuelco pared pladur alta resistencia",
    ctaLabel: "Check Wall Anchors on Amazon",
    bestFor: "Heavy Rods Without Studs",
    priceTier: "$",
    pros: ["Rock-solid hold in hollow drywall", "Won't spin or strip"],
    cons: ["Requires 1/2-inch drill bit"],
  },
};

/**
 * Dynamically selects 3 tightly relevant Amazon products for any article
 * based on its amazonProductFocus, cluster, or slug.
 */
export function getProductsForArticle(
  focusText: string,
  cluster: string,
  slug: string
): [AmazonProductRecommendation, AmazonProductRecommendation, AmazonProductRecommendation] {
  const haystack = `${focusText} ${cluster} ${slug}`.toLowerCase();

  if (/grommet|eyelet/.test(haystack)) {
    return [CATALOG.GROMMET_PRESS_KIT, CATALOG.HEAVY_DUTY_1_INCH_ROD, CATALOG.GINGHER_SHEARS_TAPE];
  }
  if (/pinch|pleat|french|box|goblet|header|tape|hook/.test(haystack)) {
    return [CATALOG.PINCH_PLEAT_TAPE_KIT, CATALOG.CURTAIN_RINGS_CLIPS, CATALOG.DRAPERY_WEIGHTS_AND_BUCKRAM];
  }
  if (/blackout|thermal|interlining|lining|light-blocking/.test(haystack)) {
    return [CATALOG.ROCLON_BLACKOUT_LINING, CATALOG.UMBRA_TWILIGHT_ROD, CATALOG.THERMAL_COTTON_SATEEN_LINING];
  }
  if (/double|sheer|layered/.test(haystack)) {
    return [CATALOG.DOUBLE_CURTAIN_ROD, CATALOG.THERMAL_COTTON_SATEEN_LINING, CATALOG.CURTAIN_RINGS_CLIPS];
  }
  if (/track|bay|ceiling|traverse/.test(haystack)) {
    return [CATALOG.TRAVERSE_CEILING_TRACK, CATALOG.PINCH_PLEAT_TAPE_KIT, CATALOG.TOGGLE_ANCHORS_KIT];
  }
  if (/anchor|bracket|drywall|mount|rod|sag/.test(haystack)) {
    return [CATALOG.HEAVY_DUTY_1_INCH_ROD, CATALOG.TOGGLE_ANCHORS_KIT, CATALOG.UMBRA_TWILIGHT_ROD];
  }
  if (/ring|clip/.test(haystack)) {
    return [CATALOG.CURTAIN_RINGS_CLIPS, CATALOG.HEAVY_DUTY_1_INCH_ROD, CATALOG.PINCH_PLEAT_TAPE_KIT];
  }
  if (/sew|hem|shear|scissor|cut|weight|buckram|machine|thread/.test(haystack)) {
    return [CATALOG.GINGHER_SHEARS_TAPE, CATALOG.DRAPERY_WEIGHTS_AND_BUCKRAM, CATALOG.ROCLON_BLACKOUT_LINING];
  }
  if (/fabric|linen|velvet|cotton|pattern|repeat|width/.test(haystack)) {
    return [CATALOG.LINEN_BLEND_FABRIC, CATALOG.THERMAL_COTTON_SATEEN_LINING, CATALOG.GINGHER_SHEARS_TAPE];
  }

  return [CATALOG.ROCLON_BLACKOUT_LINING, CATALOG.HEAVY_DUTY_1_INCH_ROD, CATALOG.GINGHER_SHEARS_TAPE];
}
