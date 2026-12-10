# Zakat Calculator Pakistan (زکوٰۃ کیلکولیٹر)

Static site: open `index.html`. No build step.

## Settings
- `js/config.js` — AdSense ID and ad slots, backup gold rate, rate adjustment.
- `ads.txt` — put your AdSense publisher ID here after approval.
- `contact.html` — Google Form link (`__CONTACT_FORM_URL__`).
- `https://asaanzakat.github.io/` placeholders (canonical, sitemap, robots, share image) — replaced with the live address at deploy.

## Voice
`audio/` holds Urdu clips: instructions, karat names, numbers 1–99, سو / ہزار / لاکھ / کروڑ.
The result is read by joining number clips.

## Gold rate
Live estimate = world gold price (gold-api.com) × USD→PKR (open.er-api.com), cached 3 hours.
If both fail, the backup rate in `js/config.js` is used. Users can type their jeweller's rate.
