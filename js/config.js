/* ===== Site settings — edit these ===== */
window.SITE = {
  /* Google AdSense: paste your publisher ID after approval, e.g. "ca-pub-1234567890123456".
     While it stays as the placeholder, no ads load and ad boxes are hidden. */
  ADSENSE_CLIENT: "ca-pub-XXXXXXXXXXXXXXXX",
  /* Ad unit slot IDs from AdSense > Ads > By ad unit (leave "" to use Auto ads only) */
  ADSENSE_SLOTS: { side: "", inline: "" },

  /* Backup 24-karat rate per tola (PKR), used only if the live rate can't load.
     Update it now and then from the Sarafa Association rate. */
  FALLBACK_RATE_24K: 398436,
  FALLBACK_DATE: "2026-12-09",

  /* Live rate = world gold price x USD/PKR. Multiply by this to match the local Sarafa rate
     (1.00 = no change, 1.01 = 1% higher). */
  RATE_ADJUST: 1.00
};
