/* ==========================================================================
   HOUSE OF WAGHA — Product Data Module
   --------------------------------------------------------------------------
   Single source of truth for all products.
   To add a new product, simply append an object to the PRODUCTS array below.
   No build step required — this file is loaded as a classic script and
   exposes `window.HOW_PRODUCTS` and helper functions globally.

   NOTE: Image extensions match the actual uploaded files exactly
   (.jpg / .jpeg / .png). The category hero images are also listed as
   products so every uploaded photo is showcased on the site.
   ========================================================================== */

(function (global) {
  'use strict';

  /* ----------------------------------------------------------------------
     CATEGORY DEFINITIONS
     Each category maps to a folder under assets/images/<slug>/
     ---------------------------------------------------------------------- */
  const CATEGORIES = [
    {
      slug: 'swaminarayan-poshak',
      name: 'Swaminarayan Poshak',
      tagline: 'Regal attire crafted for Swaminarayan Bhagwan',
      image: 'assets/images/swaminarayan/swaminarayan-poshak.jpg'
    },
    {
      slug: 'hanuman-dada-poshak',
      name: 'Hanuman Dada Poshak',
      tagline: 'Devotional elegance for Hanuman Dada',
      image: 'assets/images/ghanshyam/ghanshyam-maharaj-poshak.jpg'
    },
    {
      slug: 'mukut',
      name: 'Mukut',
      tagline: 'Sacred crowns adorned with divine grace',
      image: 'assets/images/mukut/mukut.jpg'
    }
  ];

  /* ----------------------------------------------------------------------
     PRODUCTS
     image  -> primary image (also used as gallery[0])
     gallery-> optional extra views; falls back to [image] when omitted
     ---------------------------------------------------------------------- */
  const PRODUCTS = [
    /* ===================== SWAMINARAYAN POSHAK ===================== */
    {
      id: 'sw-01',
      name: 'Shriji Raj Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-01.jpeg',
      description: 'A majestic Raj Poshak rendered in pure silk, hand-embroidered with traditional motifs that honour the divine presence of Swaminarayan Bhagwan.',
      material: 'Pure mulberry silk, zari thread, hand-stitched embellishments.',
      care: 'Dry clean only. Store wrapped in soft muslin away from direct sunlight.'
    },
    {
      id: 'sw-02',
      name: 'Kanchi Pattu Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-02.jpeg',
      description: 'Inspired by the looms of Kanchipuram, this Poshak carries a timeless gold border and a serene, devotional palette.',
      material: 'Kanchipuram silk with pure gold zari weaving.',
      care: 'Dry clean only. Keep folded with acid-free tissue.'
    },
    {
      id: 'sw-03',
      name: 'Banarasi Shringar Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-03.jpeg',
      description: 'An opulent Banarasi weave with intricate floral jaal, designed for grand festival celebrations.',
      material: 'Banarasi silk, real zari, handwoven by master weavers.',
      care: 'Professional dry cleaning. Avoid perfume contact.'
    },
    {
      id: 'sw-04',
      name: 'Pastel Devotion Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-04.jpeg',
      description: 'A soft pastel silk Poshak that radiates calm and reverence, finished with a delicate gold hem.',
      material: 'Lightweight art silk, gold thread detailing.',
      care: 'Dry clean only. Store in a cool, dry place.'
    },
    {
      id: 'sw-05',
      name: 'Royal Crimson Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-05.png',
      description: 'Deep crimson silk adorned with regal embroidery — a statement of devotion fit for the divine king.',
      material: 'Heavy silk brocade, zari and sequin work.',
      care: 'Dry clean only. Handle with clean, dry hands.'
    },
    {
      id: 'sw-06',
      name: 'Ivory Serenity Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-06.png',
      description: 'An ivory silk Poshak with subtle tonal embroidery, embodying purity and grace.',
      material: 'Matka silk, tone-on-tone thread work.',
      care: 'Dry clean only. Protect from moisture.'
    },
    {
      id: 'sw-07',
      name: 'Peacock Heritage Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-07.png',
      description: 'A vibrant heritage piece featuring peacock-inspired artistry in gold and emerald threads.',
      material: 'Silk blend, resham and zari embroidery.',
      care: 'Dry clean only. Store flat to preserve shape.'
    },
    {
      id: 'sw-08',
      name: 'Lotus Bloom Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-08.jpeg',
      description: 'Hand-painted lotus motifs grace this serene Poshak, symbolising spiritual awakening.',
      material: 'Tussar silk, aari hand embroidery.',
      care: 'Dry clean only. Keep away from sharp objects.'
    },
    {
      id: 'sw-09',
      name: 'Gilded Majesty Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-09.jpeg',
      description: 'An all-over gilded weave that captures the splendour of temple rituals and divine celebrations.',
      material: 'Pure silk, dense gold zari jaal.',
      care: 'Dry clean only. Wrap in muslin for storage.'
    },
    {
      id: 'sw-10',
      name: 'Twilight Velvet Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/sw-10.jpeg',
      description: 'A rich velvet Poshak with gold accents, perfect for evening aarti and winter observances.',
      material: 'Silk velvet, zari border, hand embellishment.',
      care: 'Dry clean only. Brush gently with a soft cloth.'
    },
    {
      id: 'sw-hero',
      name: 'Swaminarayan Heritage Poshak',
      category: 'swaminarayan-poshak',
      image: 'assets/images/swaminarayan/swaminarayan-poshak.jpg',
      description: 'The signature Swaminarayan Poshak — a centrepiece of our atelier, showcasing the finest devotional craftsmanship.',
      material: 'Premium silk, hand-set zari and stonework.',
      care: 'Dry clean only. Store wrapped in muslin.'
    },

    /* ===================== HANUMAN DADA POSHAK ===================== */
    {
      id: 'gh-01',
      name: 'Bal Gopal Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-01.png',
      description: 'A tender, childlike Poshak for Hanuman Dada, crafted in soft hues with gentle embroidery.',
      material: 'Soft cotton-silk blend, light thread work.',
      care: 'Hand wash or dry clean. Air dry in shade.'
    },
    {
      id: 'gh-02',
      name: 'Makhan Chor Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-02.png',
      description: 'A playful yet reverent Poshak celebrating the beloved leela of Makhan Chor.',
      material: 'Yellow silk, gold zari accents.',
      care: 'Dry clean only. Store with care.'
    },
    {
      id: 'gh-03',
      name: 'Vasant Panchami Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-03.png',
      description: 'A radiant yellow Poshak honouring the festival of Vasant, full of springtime devotion.',
      material: 'Pure silk, floral resham embroidery.',
      care: 'Dry clean only. Keep away from direct light.'
    },
    {
      id: 'gh-04',
      name: 'Van Vishal Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-04.png',
      description: 'A forest-green Poshak inspired by the woodlands where Hanuman Dada wandered.',
      material: 'Silk blend, leaf-motif zari work.',
      care: 'Dry clean only. Fold with tissue paper.'
    },
    {
      id: 'gh-05',
      name: 'Mor Pankh Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-05.png',
      description: 'Adorned with peacock-feather motifs, this Poshak echoes the divine playfulness of childhood.',
      material: 'Art silk, hand embroidery.',
      care: 'Dry clean only. Store flat.'
    },
    {
      id: 'gh-06',
      name: 'Chandan Tilak Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-06.png',
      description: 'A pristine white Poshak with sandalwood-toned detailing, evoking sacred tilak rituals.',
      material: 'Cotton-silk, subtle gold piping.',
      care: 'Gentle dry clean. Avoid staining.'
    },
    {
      id: 'gh-07',
      name: 'Radha Raman Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-07.png',
      description: 'A devotional Poshak in rose and gold, celebrating the sweetness of divine love.',
      material: 'Silk, zari and sequin work.',
      care: 'Dry clean only. Handle with reverence.'
    },
    {
      id: 'gh-08',
      name: 'Annakut Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-08.jpeg',
      description: 'A grand festive Poshak created for the Annakut celebration, rich in colour and craft.',
      material: 'Heavy silk brocade, dense embroidery.',
      care: 'Dry clean only. Store wrapped in muslin.'
    },
    {
      id: 'gh-09',
      name: 'Gopi Vastra Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-09.jpg',
      description: 'A delicate Poshak inspired by the playful leelas of Vrindavan, soft and luminous.',
      material: 'Light silk, hand thread work.',
      care: 'Dry clean only. Keep dry.'
    },
    {
      id: 'gh-10',
      name: 'Shyamal Rang Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/gh-10.jpg',
      description: 'Deep blue tones with silver accents, reflecting the divine complexion of Hanuman Dada.',
      material: 'Silk blend, silver zari work.',
      care: 'Dry clean only. Store away from moisture.'
    },
    {
      id: 'gh-hero',
      name: 'Hanuman Dada Heritage Poshak',
      category: 'hanuman-dada-poshak',
      image: 'assets/images/ghanshyam/ghanshyam-maharaj-poshak.jpg',
      description: 'The signature Hanuman Dada Poshak — a centrepiece of our atelier, showcasing the finest devotional craftsmanship.',
      material: 'Premium silk, hand-set zari and stonework.',
      care: 'Dry clean only. Store wrapped in muslin.'
    },

    /* ===================== MUKUT ===================== */
    {
      id: 'mk-01',
      name: 'Kiran Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-01.jpeg',
      description: 'A radiant crown of golden rays, symbolising the divine light that guides devotees.',
      material: 'Gold-plated brass, semi-precious stones.',
      care: 'Wipe with a soft, dry cloth. Store in a padded box.'
    },
    {
      id: 'mk-02',
      name: 'Chandrakor Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-02.jpeg',
      description: 'A crescent-adorned Mukut representing the moon’s calm and the divine’s eternal glow.',
      material: 'Gold-plated metal, enamel detailing.',
      care: 'Gentle wipe. Avoid water and chemicals.'
    },
    {
      id: 'mk-03',
      name: 'Kundan Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-03.jpeg',
      description: 'An exquisite Kundan-set crown, handcrafted by master artisans for grand celebrations.',
      material: 'Gold-plated base, Kundan stones, pearls.',
      care: 'Store separately. Clean with a soft brush.'
    },
    {
      id: 'mk-04',
      name: 'Peacock Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-04.jpeg',
      description: 'A majestic Mukut crowned with peacock motifs, a tribute to divine beauty.',
      material: 'Gold-plated brass, coloured enamel.',
      care: 'Wipe dry. Keep in a cushioned case.'
    },
    {
      id: 'mk-05',
      name: 'Lotus Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-05.jpeg',
      description: 'A serene lotus-shaped crown embodying purity, devotion, and spiritual awakening.',
      material: 'Gold-plated metal, stone inlay.',
      care: 'Soft cloth only. Avoid moisture.'
    },
    {
      id: 'mk-06',
      name: 'Diamond Sheen Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-06.jpeg',
      description: 'A luminous crown with crystal accents that catch the aarti flame with grace.',
      material: 'Gold-plated brass, Austrian crystals.',
      care: 'Wipe gently. Store in anti-tarnish pouch.'
    },
    {
      id: 'mk-07',
      name: 'Temple Arch Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-07.jpeg',
      description: 'Inspired by temple shikhar architecture, this Mukut carries sacred geometric form.',
      material: 'Gold-plated metal, engraved detailing.',
      care: 'Dry cloth wipe. Cushioned storage.'
    },
    {
      id: 'mk-08',
      name: 'Floral Vine Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-08.jpeg',
      description: 'A delicate crown woven with golden floral vines, soft and devotional in character.',
      material: 'Gold-plated wire, enamel flowers.',
      care: 'Handle with care. Store flat.'
    },
    {
      id: 'mk-09',
      name: 'Royal Heritage Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-09.jpg',
      description: 'A regal, heavily ornamented Mukut reserved for the most auspicious festivals.',
      material: 'Gold-plated brass, rubies and emeralds (synthetic).',
      care: 'Professional cleaning recommended. Padded box.'
    },
    {
      id: 'mk-10',
      name: 'Minimal Grace Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mk-10.jpg',
      description: 'A refined, minimal crown for everyday shrine worship — quiet elegance in gold.',
      material: 'Gold-plated metal, subtle stonework.',
      care: 'Soft wipe. Keep dry.'
    },
    {
      id: 'mk-hero',
      name: 'Heritage Mukut',
      category: 'mukut',
      image: 'assets/images/mukut/mukut.jpg',
      description: 'The signature Mukut of our atelier — a timeless crown embodying devotion and divine grace.',
      material: 'Gold-plated brass, hand-set stones.',
      care: 'Wipe with a soft, dry cloth. Store in a padded box.'
    }
  ];

  /* ----------------------------------------------------------------------
     HELPERS
     ---------------------------------------------------------------------- */

  /** Resolve a category object by its slug. */
  function getCategory(slug) {
    return CATEGORIES.find(function (c) { return c.slug === slug; }) || null;
  }

  /** Resolve a product object by its id. */
  function getProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === id; }) || null;
  }

  /** Return products filtered by category slug (all if slug omitted). */
  function getProductsByCategory(slug) {
    if (!slug) return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) { return p.category === slug; });
  }

  /** Build the full gallery array for a product (falls back to [image]). */
  function getGallery(product) {
    if (product && Array.isArray(product.gallery) && product.gallery.length) {
      return product.gallery.slice();
    }
    return product ? [product.image] : [];
  }

  /** Expose the API on the global object. */
  global.HOW = global.HOW || {};
  global.HOW.CATEGORIES = CATEGORIES;
  global.HOW.PRODUCTS = PRODUCTS;
  global.HOW.getCategory = getCategory;
  global.HOW.getProduct = getProduct;
  global.HOW.getProductsByCategory = getProductsByCategory;
  global.HOW.getGallery = getGallery;

  // Backwards-compatible flat references
  global.HOW_PRODUCTS = PRODUCTS;
  global.HOW_CATEGORIES = CATEGORIES;
})(window);
