{
  "api": {
    "baseUrl": "https://api.priceto.day/v1/latest/irr/",
    "refreshMs": 300000
  },
  "ui": {
    "title": "قیمت لحظه‌ای طلا، ارز و رمزارز",
    "footer": "ساخته شده با ❤️ | LearnDotfar",
    "sourceName": "priceto.day",
    "sourceUrl": "https://priceto.day",
    "defaultTab": "all",
    "featured": ["usd", "tether", "euro", "gold-18k"]
  },
  "symbols": {
    "usd":  { "name": "دلار آمریکا",  "cat": "currency", "unit": "تومان" },
    "euro": { "name": "یورو",          "cat": "currency", "unit": "تومان" },
    "gbp":  { "name": "پوند انگلیس",   "cat": "currency", "unit": "تومان" },
    "aed":  { "name": "درهم امارات",   "cat": "currency", "unit": "تومان" },
    "try":  { "name": "لیر ترکیه",     "cat": "currency", "unit": "تومان" },
    "cny":  { "name": "یوان چین",      "cat": "currency", "unit": "تومان" },
    "cad":  { "name": "دلار کانادا",   "cat": "currency", "unit": "تومان" },
    "aud":  { "name": "دلار استرالیا", "cat": "currency", "unit": "تومان" },

    "gold-18k":    { "name": "طلای ۱۸ عیار", "cat": "gold", "unit": "تومان" },
    "gold-24k":    { "name": "طلای ۲۴ عیار", "cat": "gold", "unit": "تومان" },
    "gold-miskal": { "name": "مثقال طلا",     "cat": "gold", "unit": "تومان" },
    "gold-ounce":  { "name": "انس طلا",       "cat": "gold", "unit": "دلار" },

    "coin-emami":                  { "name": "سکه امامی",             "cat": "gold", "unit": "تومان" },
    "coin-baharazadi":             { "name": "سکه بهار آزادی",        "cat": "gold", "unit": "تومان" },
    "coin-baharazadi-nim":         { "name": "نیم سکه",               "cat": "gold", "unit": "تومان" },
    "coin-baharazadi-rob":         { "name": "ربع سکه",               "cat": "gold", "unit": "تومان" },
    "coin-gerami":                 { "name": "سکه یک گرمی",           "cat": "gold", "unit": "تومان" },

    "coin-emami-market":           { "name": "سکه امامی (بازار)",      "cat": "gold", "unit": "تومان" },
    "coin-baharazadi-market":      { "name": "سکه بهار آزادی (بازار)", "cat": "gold", "unit": "تومان" },
    "coin-baharazadi-nim-market":  { "name": "نیم سکه (بازار)",        "cat": "gold", "unit": "تومان" },
    "coin-baharazadi-rob-market":  { "name": "ربع سکه (بازار)",        "cat": "gold", "unit": "تومان" },
    "coin-gerami-market":          { "name": "سکه گرمی (بازار)",       "cat": "gold", "unit": "تومان" },

    "bitcoin":      { "name": "بیت‌کوین",  "cat": "crypto", "unit": "تومان" },
    "ethereum":     { "name": "اتریوم",    "cat": "crypto", "unit": "تومان" },
    "tether":       { "name": "تتر",       "cat": "crypto", "unit": "تومان" },
    "silver-ounce": { "name": "انس نقره",  "cat": "crypto", "unit": "دلار" },
    "brent":        { "name": "نفت برنت",  "cat": "crypto", "unit": "دلار" }
  },
  "tabs": [
    { "key": "all",      "label": "همه" },
    { "key": "currency", "label": "ارز" },
    { "key": "gold",     "label": "طلا و سکه" },
    { "key": "crypto",   "label": "رمزارز" }
  ]
}
