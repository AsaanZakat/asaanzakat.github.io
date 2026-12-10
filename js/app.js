(function () {
  "use strict";
  var TOLA_G = 11.6638038, OZ_G = 31.1034768, NISAB_TOLA = 7.5, RATE = 0.025;
  var CFG = window.SITE || {};
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- text ---------- */
  var UR_NUM = "ایک دو تین چار پانچ چھ سات آٹھ نو دس گیارہ بارہ تیرہ چودہ پندرہ سولہ سترہ اٹھارہ انیس بیس اکیس بائیس تئیس چوبیس پچیس چھبیس ستائیس اٹھائیس انتیس تیس اکتیس بتیس تینتیس چونتیس پینتیس چھتیس سینتیس اڑتیس انتالیس چالیس اکتالیس بیالیس تینتالیس چوالیس پینتالیس چھیالیس سینتالیس اڑتالیس انچاس پچاس اکیاون باون ترپن چون پچپن چھپن ستاون اٹھاون انسٹھ ساٹھ اکسٹھ باسٹھ تریسٹھ چونسٹھ پینسٹھ چھیاسٹھ سڑسٹھ اڑسٹھ انہتر ستر اکہتر بہتر تہتر چوہتر پچہتر چھہتر ستتر اٹھہتر اناسی اسی اکیاسی بیاسی تراسی چوراسی پچاسی چھیاسی ستاسی اٹھاسی نواسی نوے اکانوے بانوے ترانوے چورانوے پچانوے چھیانوے ستانوے اٹھانوے ننانوے".split(" ");
  var T = {
    ur: {
      title: "آسان زکوٰۃ", subtitle: "سونے کی زکوٰۃ کا کیلکولیٹر", listen: "سنیں کہ کیسے استعمال کریں",
      q_karat: "سونا کتنے کیرٹ (قیراط) کا ہے؟", karat: "کیرٹ", karat_coin: "کیرٹ (قیراط)", k24d: "بسکٹ / خالص", k22d: "عام زیور", k21d: "زیور", k18d: "ہلکا زیور",
      karat_hint: "معلوم نہیں؟ 22 چنیں — زیادہ تر زیور 22 کا ہوتا ہے",
      q_weight: "کتنا سونا ہے؟", u_tola: "تولہ", u_gram: "گرام", tola: "تولہ", masha: "ماشہ", ratti: "رتی", gram: "گرام",
      more_weight: "ماشہ اور رتی بھی ہے؟ یہاں دبائیں", masha_hint: "12 ماشے = 1 تولہ · 8 رتی = 1 ماشہ", gram_hint: "1 تولہ = 11.664 گرام",
      res_zero: "پہلے سونا لکھیں", res_due: "آپ کی زکوٰۃ", res_notdue: "سونا ساڑھے 7 تولے سے کم ہے",
      say_result: "زکوٰۃ سنیں", calc: "زکوٰۃ دیکھیں", f_table: "زکوٰۃ ٹیبل", f_guide: "زکوٰۃ گائیڈ", f_articles: "مضامین", f_masail: "سوال جواب", tbl_title: "کتنے تولے سونے پر کتنی زکوٰۃ؟ (2026)", th_tola: "تولے", calc_title: "سونے کی زکوٰۃ", listen_short: "طریقہ سنیں", details: "حساب کی تفصیل", change_rate: "اپنے سنار کا ریٹ لکھیں", install: "انسٹال", copy: "کاپی کریں", share_zakat: "زکوٰۃ شیئر کریں", more_apps: "انسٹاگرام / مزید", other_apps: "فیس بک، انسٹاگرام اور دوسری ایپس", ib_title: "فون میں محفوظ کریں", ib_sub: "اگلی بار ایک بٹن سے کھلے گی", ib_yes: "محفوظ کریں", site_share: "ویب سائٹ دوسروں کو بھیجیں", site_save: "ویب سائٹ اپنے فون میں محفوظ کریں", copied: "لنک کاپی ہو گیا ✔", pic_btn: "تصویر بنا کر بھیجیں", pic_title: "زکوٰۃ کی تصویر", pic_send: "تصویر بھیجیں", pic_save: "تصویر فون میں محفوظ کریں", pic_hint_share: "«تصویر بھیجیں» دبائیں ← واٹس ایپ چنیں ← جسے بھیجنی ہو اسے چنیں۔", pic_hint_save: "تصویر محفوظ کریں، پھر واٹس ایپ میں 📎 دبا کر گیلری سے بھیجیں۔", pic_saved: "تصویر محفوظ ہو گئی ✔",
      help_android: "اوپر کونے میں <b>⋮</b> (تین نقطے) دبائیں، پھر <b>ہوم اسکرین میں شامل کریں</b> (Add to Home screen) دبائیں۔ ویب سائٹ کا نشان آپ کے فون پر آ جائے گا۔",
      help_ios: "نیچے <b>شیئر</b> کا نشان (⬆️) دبائیں، پھر <b>Add to Home Screen</b> دبائیں۔",
      help_pc: "کی بورڈ پر <b>Ctrl + D</b> دبائیں (میک پر <b>⌘ + D</b>) — ویب سائٹ بک مارک ہو جائے گی۔",
      saved_ok: "✔ ویب سائٹ آپ کے فون میں محفوظ ہو گئی", rate_how: "ریٹ کہاں سے آتا ہے؟", rate_title: "آج کا سونے کا ریٹ", my_rate: "اپنے سنار کا ریٹ (1 تولہ، اسی کیرٹ کا):",
      reset: "خودکار ریٹ", share: "واٹس ایپ پر بھیجیں",
      disclaimer: "یہ کیلکولیٹر صرف اندازے کے لیے ہے۔ مسئلے کے لیے کسی مستند عالم سے رجوع کریں۔",
      b_weight: "آپ کا کل سونا", b_rate: "ریٹ فی تولہ", b_value: "آپ کے سارے سونے کی قیمت", b_zakat: "زکوٰۃ = قیمت کا 2.5%", b_how: "تولے × ایک تولے کا ریٹ",
      tolas: "تولے", one_tola: "1 تولہ", src_live: "اندازاً ریٹ (عالمی قیمت سے) — ", src_fb: "آخری معلوم ریٹ — ",
      src_custom: "✔ آپ کا اپنا ریٹ استعمال ہو رہا ہے", src_note: " · صحیح ریٹ سنار سے پوچھیں", rupees: "روپے",
      not_due_short: "زکوٰۃ نہیں", ex: "مثلاً ", lang: "English",
      wa: "میں نے اپنے سونے کی زکوٰۃ اس آسان کیلکولیٹر سے نکالی۔ آپ بھی دیکھیں:", wa_res: "پورا حساب دیکھیں:", sent_note: "یہ حساب آپ کو بھیجا گیا ہے، بھیجنے والے کے ریٹ پر۔ اپنی زکوٰۃ کے لیے اوپر اپنا سونا لکھیں۔", src_sent: "بھیجنے والے کا ریٹ — "
    },
    en: {
      title: "Asaan Zakat", subtitle: "Gold zakat calculator", listen: "Listen: how to use (Urdu)",
      q_karat: "What karat is your gold?", karat: "Karat", karat_coin: "Karat", k24d: "Bar / pure", k22d: "Most jewellery", k21d: "Jewellery", k18d: "Light jewellery",
      karat_hint: "Not sure? Choose 22 karat — most jewellery is 22K.",
      q_weight: "How much gold?", u_tola: "Tola", u_gram: "Grams", tola: "Tola", masha: "Masha", ratti: "Ratti", gram: "Grams",
      more_weight: "Also have masha / ratti? Tap here", masha_hint: "12 masha = 1 tola · 8 ratti = 1 masha", gram_hint: "1 tola = 11.664 grams",
      res_zero: "Enter your gold first", res_due: "Your zakat", res_notdue: "Gold is less than 7.5 tola",
      say_result: "Hear zakat (Urdu)", calc: "Show zakat", f_table: "Zakat table", f_guide: "Zakat guide", f_articles: "Articles", f_masail: "Zakat Q&A", tbl_title: "Zakat for common gold weights (2026)", th_tola: "Tola", calc_title: "Zakat on gold", listen_short: "How to use", details: "How it was calculated", change_rate: "Enter your jeweller's rate", install: "Install", copy: "Copy", share_zakat: "Share zakat", more_apps: "Instagram / more", other_apps: "Facebook, Instagram & other apps", ib_title: "Save to your phone", ib_sub: "Open it with one tap next time", ib_yes: "Save", site_share: "Share this website", site_save: "Save this website on your phone", copied: "Link copied ✔", pic_btn: "Share as picture", pic_title: "Zakat picture", pic_send: "Send picture", pic_save: "Save picture", pic_hint_share: "Tap “Send picture” → choose WhatsApp → choose the contact.", pic_hint_save: "Save the picture, then send it from your gallery in WhatsApp (📎).", pic_saved: "Picture saved ✔",
      help_android: "Tap <b>⋮</b> (three dots) at the top corner, then <b>Add to Home screen</b>. The site icon will appear on your phone.",
      help_ios: "Tap the <b>Share</b> icon (⬆️) at the bottom, then <b>Add to Home Screen</b>.",
      help_pc: "Press <b>Ctrl + D</b> (<b>⌘ + D</b> on Mac) to bookmark this site.",
      saved_ok: "✔ Website saved on your phone", rate_how: "Where does the rate come from?", rate_title: "Today's gold rate", my_rate: "Your jeweller's rate (1 tola, same karat):",
      reset: "Auto rate", share: "Send on WhatsApp",
      disclaimer: "This calculator is an estimate. For religious rulings, consult a qualified scholar.",
      b_weight: "Your total gold", b_rate: "Rate per tola", b_value: "Value of all your gold", b_zakat: "Zakat = 2.5% of value", b_how: "tola × rate of 1 tola",
      tolas: "tola", one_tola: "1 tola", src_live: "Estimated (world gold price) — ", src_fb: "Last known rate — ",
      src_custom: "✔ Using your own rate", src_note: " · ask your jeweller for the exact rate", rupees: "rupees",
      not_due_short: "No zakat", ex: "e.g. ", lang: "اردو",
      wa: "I calculated zakat on my gold with this easy calculator. Try it:", wa_res: "See the full calculation:", sent_note: "This calculation was sent to you, at the sender's rate. Enter your own gold above to see your zakat.", src_sent: "Sender's rate — "
    }
  };

  /* ---------- state ---------- */
  var S = { karat: 22, unit: "tola", tola: 0, masha: 0, ratti: 0, gram: 0, lang: "ur", myRate: null };
  try { Object.assign(S, JSON.parse(localStorage.getItem("zk_state") || "{}")); } catch (e) {}
  /* A shared link carries the sender's numbers (?k=22&t=17…): open with the same zakat showing */
  var fromLink = false, linkRate = null, linkDate = "", ownState = JSON.stringify(S);
  try {
    var q = new URLSearchParams(location.search), num = function (k) { var v = parseFloat(q.get(k)); return v > 0 && v < 1e6 ? v : 0; };
    if ([24, 22, 21, 18].indexOf(+q.get("k")) >= 0 && (num("t") || num("m") || num("r") || num("g"))) {
      S.karat = +q.get("k");
      if (num("g")) { S.unit = "gram"; S.gram = num("g"); } else { S.unit = "tola"; S.tola = num("t"); S.masha = num("m"); S.ratti = num("r"); }
      S.myRate = null;
      linkRate = num("rate") > 1000 ? { k: num("rate") } : num("p") > 1000 ? { p24: num("p") } : null;
      linkDate = /^\d{4}-\d{2}-\d{2}$/.test(q.get("d") || "") ? q.get("d") : "";
      fromLink = !!linkRate;
      history.replaceState(null, "", location.pathname + location.hash);
    }
  } catch (e) {}
  function niceDate(iso) {
    var d = new Date(iso + "T12:00:00"); if (isNaN(d)) return iso;
    return d.toLocaleDateString(S.lang === "en" ? "en-GB" : "ur-PK", { day: "numeric", month: "long", year: "numeric" });
  }
  var rate24 = CFG.FALLBACK_RATE_24K || 398436, rateSrc = "fb", rateTime = niceDate(CFG.FALLBACK_DATE || "");

  function save() { if (fromLink) return; try { localStorage.setItem("zk_state", JSON.stringify(S)); } catch (e) {} }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function t(k) { return (T[S.lang] && T[S.lang][k]) || T.ur[k] || ""; }

  function urduWords(n) {
    n = Math.round(n); if (n === 0) return "صفر";
    var out = [];
    var cr = Math.floor(n / 1e7), lk = Math.floor(n % 1e7 / 1e5), hz = Math.floor(n % 1e5 / 1e3), sa = Math.floor(n % 1e3 / 100), r = n % 100;
    if (cr) out.push(urduWords(cr), "کروڑ");
    if (lk) out.push(UR_NUM[lk - 1], "لاکھ");
    if (hz) out.push(UR_NUM[hz - 1], "ہزار");
    if (sa) out.push(UR_NUM[sa - 1], "سو");
    if (r) out.push(UR_NUM[r - 1]);
    return out.join(" ");
  }
  function numClips(n) {
    n = Math.round(n); var c = [];
    var cr = Math.floor(n / 1e7), lk = Math.floor(n % 1e7 / 1e5), hz = Math.floor(n % 1e5 / 1e3), sa = Math.floor(n % 1e3 / 100), r = n % 100;
    if (cr) c = c.concat(numClips(cr), ["crore"]);
    if (lk) c.push("n" + lk, "lakh");
    if (hz) c.push("n" + hz, "hazar");
    if (sa) c.push("n" + sa, "sau");
    if (r) c.push("n" + r);
    return c;
  }

  /* ---------- audio ---------- */
  var queue = [], cur = null, cache = {};
  function clip(name) { if (!cache[name]) { cache[name] = new Audio("audio/" + name + ".mp3"); cache[name].preload = "auto"; } return cache[name]; }
  function stopAudio() { queue = []; if (cur) { cur.pause(); cur.currentTime = 0; } cur = null; $("sayBtn").classList.remove("playing"); }
  function play(names) {
    stopAudio(); queue = names.slice(); names.forEach(clip);
    $("sayBtn").classList.add("playing"); next();
  }
  function next() {
    if (!queue.length) { cur = null; $("sayBtn").classList.remove("playing"); return; }
    cur = clip(queue.shift()); cur.currentTime = 0;
    cur.onended = next; cur.onerror = next;
    var p = cur.play(); if (p && p.catch) p.catch(next);
  }

  /* ---------- calc ---------- */
  function weightTola() {
    return S.unit === "gram" ? (+S.gram || 0) / TOLA_G : (+S.tola || 0) + (+S.masha || 0) / 12 + (+S.ratti || 0) / 96;
  }
  function rateK() {
    if (fromLink && linkRate) return linkRate.k || linkRate.p24 * S.karat / 24;   // the sender's rate, frozen
    return S.myRate ? +S.myRate : rate24 * S.karat / 24;
  }
  function calc() {
    var w = weightTola(), r = rateK(), v = w * r, z = v * RATE;
    return { w: w, r: r, v: v, z: Math.round(z), due: w >= NISAB_TOLA - 1e-9 };
  }

  function render() {
    var c = calc(), res = $("result");
    document.querySelectorAll(".karat").forEach(function (b) { b.setAttribute("aria-checked", +b.dataset.k === S.karat ? "true" : "false"); });
    document.querySelectorAll(".unit-switch button").forEach(function (b) { b.classList.toggle("on", b.dataset.unit === S.unit); });
    $("tolaBox").hidden = S.unit !== "tola"; $("gramBox").hidden = S.unit !== "gram";
    ["tola", "masha", "ratti", "gram"].forEach(function (f) { var el = $(f); if (document.activeElement !== el) el.value = S[f]; });

    res.classList.remove("due", "notdue", "empty");
    $("imgShare").hidden = c.w <= 0; $("zkMore").hidden = c.w <= 0; $("picBtn").hidden = c.w <= 0; $("bdWrap").hidden = c.w <= 0;
    if (S.myRate) $("rateMore").open = true; $("sayBtn").hidden = false;
    if (c.w <= 0) {
      $("resIcon").textContent = ""; $("resLabel").textContent = t("res_zero"); $("resAmount").textContent = "—"; $("resWords").textContent = ""; res.classList.add("empty");
    } else if (c.due) {
      res.classList.add("due"); $("resIcon").textContent = "✓"; $("resLabel").textContent = t("res_due");
      var nz = "Rs " + fmt(c.z);
      if ($("resAmount").textContent !== nz) { var h = $("resHero"); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop"); }
      $("resAmount").textContent = nz; fitAmount(); $("resWords").textContent = S.lang === "en" ? "" : urduWords(c.z) + " روپے";
    } else {
      res.classList.add("notdue"); $("resIcon").textContent = "✕"; $("resLabel").textContent = t("res_notdue");
      $("resAmount").textContent = t("not_due_short"); $("resWords").textContent = "";
    }
    var wtxt = (Math.round(c.w * 1000) / 1000) + " " + t("tolas") + (S.unit === "gram" ? " (" + S.gram + " g)" : "");
    $("breakdown").innerHTML = c.w > 0 ?
      "<dt>" + t("b_weight") + "</dt><dd class=\"txt\"><bdi>" + wtxt + "</bdi></dd>" +
      "<dt>" + t("b_value") + "<small><bdi dir=\"ltr\">" + (Math.round(c.w * 1000) / 1000) + " × Rs " + fmt(c.r) + "</bdi></small></dt><dd>Rs " + fmt(c.v) + "</dd>" +
      (c.due ? "<dt>" + t("b_zakat") + "</dt><dd><b>Rs " + fmt(c.v * RATE) + "</b></dd>" : "") : "";

    document.querySelectorAll("[data-z]").forEach(function (td) { var p = td.dataset.z.split(","); td.textContent = fmt(+p[0] * rate24 * +p[1] / 24 * RATE); });
    if ($("tblRate")) $("tblRate").textContent = "24 کیرٹ Rs " + fmt(rate24) + " فی تولہ";
    $("rateKLabel").textContent = S.karat + " " + t("karat") + " · " + t("one_tola");
    $("rateK").textContent = "Rs " + fmt(c.r);
    document.querySelector(".live-dot").classList.toggle("off", fromLink || rateSrc !== "live" || !!S.myRate);
    var src = $("rateSrc");
    if (fromLink) { src.textContent = t("src_sent") + (linkDate ? niceDate(linkDate) : ""); src.classList.add("custom"); }
    else if (S.myRate) { src.textContent = t("src_custom"); src.classList.add("custom"); }
    else { src.textContent = (rateSrc === "live" ? t("src_live") : t("src_fb")) + rateTime + t("src_note"); src.classList.remove("custom"); }
    $("myRate").placeholder = t("ex") + fmt(rate24 * S.karat / 24);
    if (document.activeElement !== $("myRate")) $("myRate").value = S.myRate || "";

    save();
  }

  /* ---------- language ---------- */
  function applyLang() {
    var en = S.lang === "en";
    document.documentElement.lang = en ? "en" : "ur";
    document.documentElement.dir = en ? "ltr" : "rtl";
    document.querySelectorAll("[data-i]").forEach(function (el) { el.textContent = t(el.dataset.i); });
    $("langBtn").textContent = t("lang");
    render();
  }

  /* ---------- events ---------- */
  document.querySelectorAll(".karat").forEach(function (b) {
    b.addEventListener("click", function () {
      if (S.myRate) S.myRate = Math.round(S.myRate * (+b.dataset.k) / S.karat); // keep same purity price
      S.karat = +b.dataset.k; render(); play(["k" + S.karat]);
    });
  });
  document.querySelectorAll(".unit-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      var w = weightTola(); S.unit = b.dataset.unit;
      if (S.unit === "gram") S.gram = Math.round(w * TOLA_G * 1000) / 1000;
      else { var tot = Math.round(w * 96); S.tola = Math.floor(tot / 96); S.masha = Math.floor(tot % 96 / 8); S.ratti = tot % 8; }
      render();
    });
  });
  var LIM = { tola: 9999, masha: 11, ratti: 7, gram: 99999 };
  function bump(f, d) {
    var v = Math.max(0, Math.min(LIM[f], Math.round(((+S[f] || 0) + d) * 100) / 100));
    if (f === "gram" && d) v = Math.max(0, Math.round((+S.gram || 0) + d));
    S[f] = v; render();
  }
  document.querySelectorAll(".pm").forEach(function (b) {
    var timer, rep;
    function start(e) { e.preventDefault(); bump(b.dataset.f, +b.dataset.d); timer = setTimeout(function () { rep = setInterval(function () { bump(b.dataset.f, +b.dataset.d); }, 110); }, 450); }
    function end() { clearTimeout(timer); clearInterval(rep); }
    b.addEventListener("pointerdown", start);
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, end); });
    b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bump(b.dataset.f, +b.dataset.d); } });
  });
  ["tola", "masha", "ratti", "gram"].forEach(function (f) {
    $(f).addEventListener("input", function () { var v = parseFloat(this.value); S[f] = isNaN(v) ? 0 : Math.max(0, Math.min(LIM[f], v)); render(); });
    $(f).addEventListener("focus", function () { this.select(); });
  });
  function showResult(speak) {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    setTimeout(function () { $("result").scrollIntoView({ behavior: "smooth", block: "center" }); }, 250);
    if (speak) sayResult();
  }
  document.querySelector(".rate-how").addEventListener("click", function () {
    var d = document.querySelector(S.lang === "en" ? "#rate-source .only-en" : "#rate-source .only-ur"); if (d) d.open = true;
  });
  /* ---------- share site / save site (Web Share API + PWA install, web.dev patterns) ---------- */
  var installEvt = null, isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent), isAndroid = /Android/i.test(navigator.userAgent);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  function siteUrl() { return location.origin + location.pathname; }
  function showHelp(html) { var h = $("saveHelp"); h.innerHTML = html; h.hidden = false; h.scrollIntoView({ behavior: "smooth", block: "center" }); }

  var shareText = "";
  function openShareSheet(text, titleKey) {
    var url = siteUrl(); shareText = text;
    $("shareTitle").textContent = t(titleKey || "site_share");
    $("shWa").href = waLink(text);
    if (isAndroid || isIOS) $("shWa").removeAttribute("target"); // app link: no blank tab left behind
    $("shFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url) + "&quote=" + encodeURIComponent(text);
    $("shMs").href = "fb-messenger://share/?link=" + encodeURIComponent(url);
    $("shMs").hidden = !(isAndroid || isIOS);   // Messenger link only works in the phone app
    $("shMore").hidden = !navigator.share;
    $("shCopy").lastChild.textContent = t("copy");
    $("shareUrl").textContent = text; $("shareSheet").hidden = false;
  }
  $("siteShare").addEventListener("click", function () { openShareSheet(t("wa") + " " + siteUrl()); });
  $("zkMore").addEventListener("click", function () { if (calc().w <= 0) { play(["zero"]); return; } openShareSheet(summaryText(), "share_zakat"); });
  $("shMore").addEventListener("click", function () {
    navigator.share({ title: t("title"), text: shareText }).catch(function () {});
  });
  $("shCopy").addEventListener("click", function () {
    var done = function () { $("shCopy").lastChild.textContent = t("copied"); };
    if (navigator.clipboard) navigator.clipboard.writeText(shareText).then(done, done); else done();
  });
  document.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { b.closest(".sheet-bg").hidden = true; }); });
  document.querySelectorAll(".sheet-bg").forEach(function (bg) { bg.addEventListener("click", function (e) { if (e.target === bg) bg.hidden = true; }); });

  function doInstall() {
    if (installEvt) {
      installEvt.prompt();
      installEvt.userChoice.then(function (r) { installEvt = null; hideBar(r.outcome !== "accepted"); });
      return;
    }
    hideBar(false);
    showHelp(isIOS ? t("help_ios") : isAndroid ? t("help_android") : t("help_pc"));
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; });
  window.addEventListener("appinstalled", function () { installEvt = null; hideBar(false); showHelp(t("saved_ok")); });
  $("siteSave").addEventListener("click", doInstall);

  // Install banner: only after the user has calculated zakat once, never on first load; snoozed 14 days if closed
  function barSnoozed() { try { return Date.now() < +(localStorage.getItem("zk_bar_snooze") || 0); } catch (e) { return false; } }
  function hideBar(snooze) { $("installBar").hidden = true; if (snooze) try { localStorage.setItem("zk_bar_snooze", Date.now() + 14 * 864e5); } catch (e) {} }
  function maybeShowBar() {
    if (standalone || barSnoozed() || !$("installBar").hidden) return;
    if (installEvt || isIOS || isAndroid) setTimeout(function () { $("installBar").hidden = false; }, 4000);
  }
  $("ibYes").addEventListener("click", doInstall);
  $("ibNo").addEventListener("click", function () { hideBar(true); });
  if (standalone) $("siteSave").hidden = true;

  $("calcBtn").addEventListener("click", function () {
    if (calc().w <= 0) { play(["zero"]); var el = S.unit === "gram" ? $("gram") : $("tola"); el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("nudge"); setTimeout(function () { el.classList.remove("nudge"); }, 1200); return; }
    showResult(true); maybeShowBar();
  });
  /* Enter / Done on the keyboard: close it and show the zakat amount */
  ["tola", "masha", "ratti", "gram", "myRate"].forEach(function (f) {
    $(f).addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      e.preventDefault(); showResult(false);
    });
  });
  $("myRate").addEventListener("input", function () { var v = parseFloat(this.value); S.myRate = v > 1000 ? v : null; render(); });
  $("resetRate").addEventListener("click", function () { S.myRate = null; $("myRate").value = ""; render(); });
  $("langBtn").addEventListener("click", function () { S.lang = S.lang === "ur" ? "en" : "ur"; applyLang(); });
  $("introBtn").addEventListener("click", function () { play(["intro"]); });
  document.querySelectorAll("[data-say]").forEach(function (b) { b.addEventListener("click", function () { play([b.dataset.say]); }); });
  $("sayBtn").addEventListener("click", function () { if (cur) { stopAudio(); return; } sayResult(); });
  function sayResult() {
    var c = calc();
    if (c.w <= 0) play(["zero"]);
    else if (!c.due) play(["not_due"]);
    else play(["res_pre"].concat(numClips(c.z), ["res_post"]));
  }

  /* ---------- share as picture ---------- */
  function makeImage() {
    var c = calc(), W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var g = cv.getContext("2d"), F = '"Noto Naskh Arabic","Segoe UI",Tahoma,Arial,sans-serif', N = "Arial,Helvetica,sans-serif";
    var bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#0b5d36"); bg.addColorStop(1, "#127a48");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.textAlign = "center"; g.direction = "rtl";
    var en = S.lang === "en", L = function (u, e) { return en ? e : u; };
    if (en) F = N;
    g.fillStyle = "#fff"; g.font = "bold 80px " + F; g.fillText(L("آسان زکوٰۃ", "Asaan Zakat"), W / 2, 120);
    g.fillStyle = "#f3d27a"; g.font = "36px " + F; g.fillText(L("سونے کی زکوٰۃ کا حساب", "Zakat on gold"), W / 2, 172);

    // summary box: karat, weight, rate, zakat — bold rows
    var wt = Math.round(c.w * 1000) / 1000;
    var rows = [
      [L("کیرٹ (قیراط)", "Karat"), S.karat + " K"],
      [L("کل وزن", "Total gold"), wt + L(" تولے", " tola")],
      [L("سونے کا ریٹ (1 تولہ)", "Gold rate (1 tola)"), "Rs " + fmt(c.r)],
      [L("کل زکوٰۃ", "Total zakat"), c.due ? "Rs " + fmt(c.z) : L("زکوٰۃ نہیں", "No zakat")]
    ];
    var bx = 60, by = 215, bw = W - 120, rh = 118;
    g.fillStyle = "#fff"; roundRect(g, bx, by, bw, rh * 4 + 20, 36); g.fill();
    rows.forEach(function (r, i) {
      var y = by + 10 + i * rh;
      if (i === 3) { g.fillStyle = "#e9f6ee"; roundRect(g, bx + 14, y + 6, bw - 28, rh - 12, 24); g.fill(); }
      else { g.strokeStyle = "#e5dfcd"; g.lineWidth = 2; g.beginPath(); g.moveTo(bx + 40, y + rh); g.lineTo(bx + bw - 40, y + rh); g.stroke(); }
      g.textAlign = en ? "left" : "right"; g.direction = en ? "ltr" : "rtl"; g.fillStyle = "#33423a"; g.font = "bold 44px " + F;
      g.fillText(r[0], en ? bx + 44 : bx + bw - 44, y + 76);
      g.textAlign = en ? "right" : "left"; g.direction = "ltr"; g.fillStyle = i === 3 ? "#0b5d36" : "#1d2a22";
      g.font = "bold " + (i === 3 ? 58 : 50) + "px " + (/[؀-ۿ]/.test(r[1]) ? F : N);
      if (/[؀-ۿ]/.test(r[1])) { g.direction = "rtl"; g.textAlign = "left"; }
      if (/[؀-ۿ]/.test(r[1])) { g.direction = "rtl"; g.textAlign = "left"; } else if (/[a-z]/i.test(r[1]) && en) g.font = "bold 50px " + N;
      g.fillText(r[1], en ? bx + bw - 44 : bx + 44, y + 78);
    });

    // big amount
    g.textAlign = "center";
    var ay = by + rh * 4 + 20 + 40;
    g.fillStyle = "#fff"; roundRect(g, bx, ay, bw, 330, 36); g.fill();
    if (c.due) {
      g.direction = en ? "ltr" : "rtl"; g.fillStyle = "#5d6b62"; g.font = "40px " + F; g.fillText(L("آپ کی زکوٰۃ", "Your zakat"), W / 2, ay + 80);
      g.direction = "ltr"; g.fillStyle = "#0b5d36"; g.font = "bold 124px " + N; g.fillText("Rs " + fmt(c.z), W / 2, ay + (en ? 230 : 200));
      if (!en) { g.direction = "rtl"; g.fillStyle = "#1d2a22"; g.font = "bold 40px " + F; fitText(g, urduWords(c.z) + " روپے", W / 2, ay + 280, bw - 80); }
    } else {
      g.direction = en ? "ltr" : "rtl"; g.fillStyle = "#5d6b62"; g.font = "bold 72px " + F; g.fillText(L("زکوٰۃ فرض نہیں", "Zakat is not due"), W / 2, ay + 150);
      g.font = "38px " + F; g.fillText(L("سونا ساڑھے سات تولے سے کم ہے", "Gold is less than 7.5 tola"), W / 2, ay + 230);
    }
    // promotion: the website address in a gold pill, so anyone who sees the picture can find the site
    var py = H - 205, pw = 760, ph = 96;
    g.fillStyle = "#f3d27a"; roundRect(g, (W - pw) / 2, py, pw, ph, 48); g.fill();
    g.direction = "ltr"; g.fillStyle = "#0b3d24"; g.font = "bold 54px " + N; g.fillText("asaanzakat.github.io", W / 2, py + 66);
    g.direction = en ? "ltr" : "rtl"; g.fillStyle = "#fff"; g.font = "bold 36px " + F; g.fillText(L("اپنی زکوٰۃ بھی مفت نکالیں · اردو آواز کے ساتھ", "Work out your zakat free · with Urdu voice"), W / 2, H - 62);
    return cv;
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function fitText(g, txt, x, y, max) { var size = 40; while (g.measureText(txt).width > max && size > 22) { size -= 2; g.font = "bold " + size + 'px "Noto Naskh Arabic",Tahoma,sans-serif'; } g.fillText(txt, x, y); }
  function dataURLtoFile(d, name) {
    var parts = d.split(","), mime = parts[0].match(/:(.*?);/)[1], bin = atob(parts[1]), n = bin.length, u8 = new Uint8Array(n);
    while (n--) u8[n] = bin.charCodeAt(n);
    return new File([u8], name, { type: mime });
  }
  function resultUrl() {
    var p = "?k=" + S.karat + (S.unit === "gram" ? "&g=" + (+S.gram || 0) : "&t=" + (+S.tola || 0) + (+S.masha ? "&m=" + S.masha : "") + (+S.ratti ? "&r=" + S.ratti : ""));
    var r = fromLink ? (linkRate.k ? "&rate=" + linkRate.k : "&p=" + linkRate.p24) : S.myRate ? "&rate=" + S.myRate : "&p=" + rate24;
    var d = fromLink ? linkDate : (S.myRate || rateSrc === "live") ? new Date().toISOString().slice(0, 10) : (CFG.FALLBACK_DATE || "");
    return location.origin + location.pathname + p + r + (d ? "&d=" + d : "");
  }
  function summaryText() {
    var c = calc(), url = resultUrl();
    var line = c.due ? "زکوٰۃ: Rs " + fmt(c.z) : "زکوٰۃ نہیں (7.5 تولے سے کم)";
    if (S.lang === "en") line = c.due ? "Zakat: Rs " + fmt(c.z) : "No zakat (less than 7.5 tola)";
    return S.karat + "K · " + (Math.round(c.w * 1000) / 1000) + (S.lang === "en" ? " tola" : " تولے") + " · " + line + "\n" + t("wa_res") + " " + url;
  }
  function waFallback(text) { location.href = "https://wa.me/?text=" + encodeURIComponent(text); }
  // Share = plain WhatsApp link. On phones it opens WhatsApp straight to the contact list.
  // Android: an intent aimed at the WhatsApp app itself, so Android does not ask "Open with…" — WhatsApp opens
  // straight on its contact list. If WhatsApp is not installed, Chrome falls back to the wa.me link.
  function waLink(text) {
    var ua = navigator.userAgent, enc = encodeURIComponent(text);
    if (/Android/i.test(ua)) return "intent://send?text=" + enc + "#Intent;scheme=whatsapp;package=com.whatsapp;S.browser_fallback_url=" + encodeURIComponent("https://wa.me/?text=" + enc) + ";end";
    if (/iPhone|iPad|iPod/i.test(ua)) return "whatsapp://send?text=" + enc;
    return "https://web.whatsapp.com/send?text=" + enc;
  }
  $("imgShare").addEventListener("click", function (e) {
    if (calc().w <= 0) { e.preventDefault(); play(["zero"]); $("tola").focus(); return; }
    this.href = waLink(summaryText());
  });

  /* Picture: build it first and show a preview; "Send" is then its own tap, with the file already made,
     so the phone's share sheet (WhatsApp → contact) opens reliably. "Save" works everywhere as a fallback. */
  var picFile = null;
  function canShareFile(f) { try { return !!(navigator.canShare && navigator.canShare({ files: [f] })); } catch (e) { return false; } }
  $("picBtn").addEventListener("click", function () {
    if (calc().w <= 0) { play(["zero"]); $("tola").focus(); return; }
    var draw = function () {
      var url = makeImage().toDataURL("image/jpeg", 0.92);
      picFile = dataURLtoFile(url, "zakat.jpg");
      $("picImg").src = url; $("picImg").alt = summaryText().split("\n")[0];
      $("picSave").href = url;
      var ok = canShareFile(picFile);
      $("picSend").hidden = !ok;
      $("picHint").textContent = t(ok ? "pic_hint_share" : "pic_hint_save");
      $("picSave").lastElementChild.textContent = t("pic_save");
      $("picSheet").hidden = false;
    };
    // make sure the Urdu font is ready before drawing on the canvas
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('bold 44px "Noto Naskh Arabic"'), document.fonts.load('36px "Noto Naskh Arabic"')]).then(draw, draw);
    else draw();
  });
  $("picSend").addEventListener("click", function () {
    if (!picFile) return;
    navigator.share({ files: [picFile], text: summaryText() }).catch(function (err) {
      if (err && err.name === "AbortError") return;
      // some apps refuse text + file together: try the picture alone
      navigator.share({ files: [picFile] }).catch(function () { $("picHint").textContent = t("pic_hint_save"); });
    });
  });
  $("picSave").addEventListener("click", function () {
    var a = this; setTimeout(function () { a.lastElementChild.textContent = t("pic_saved"); }, 300);
  });

  // keep the zakat amount on one line: shrink the font only if it does not fit
  function fitAmount() {
    var a = $("resAmount"); a.style.fontSize = "";
    var size = parseFloat(getComputedStyle(a).fontSize);
    while (a.scrollWidth > a.clientWidth && size > 26) { size -= 2; a.style.fontSize = size + "px"; }
  }
  window.addEventListener("resize", function () { if ($("result").classList.contains("due")) fitAmount(); });

  /* ---------- live rate ---------- */
  function setRate(r24, src, when) { rate24 = r24; rateSrc = src; rateTime = when; render(); }
  function fetchJSON(u) {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { ctl && ctl.abort(); }, 8000);
    return fetch(u, ctl ? { signal: ctl.signal } : {}).then(function (r) { clearTimeout(to); if (!r.ok) throw 0; return r.json(); });
  }
  function loadRate() {
    try {
      var c = JSON.parse(localStorage.getItem("zk_rate") || "null");
      if (c && c.r > 50000) { setRate(c.r, "live", c.when); if (Date.now() - c.ts < 3 * 3600e3) return; }
    } catch (e) {}
    Promise.all([fetchJSON("https://api.gold-api.com/price/XAU"), fetchJSON("https://open.er-api.com/v6/latest/USD")])
      .then(function (a) {
        var usdOz = +a[0].price, pkr = +(a[1].rates && a[1].rates.PKR);
        if (!(usdOz > 500 && pkr > 100)) throw 0;
        var r = usdOz / OZ_G * TOLA_G * pkr * (CFG.RATE_ADJUST || 1);
        if (r < 100000 || r > 5000000) throw 0;
        var when = new Date().toLocaleString(S.lang === "en" ? "en-GB" : "ur-PK", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
        r = Math.round(r);
        try { localStorage.setItem("zk_rate", JSON.stringify({ r: r, when: when, ts: Date.now() })); } catch (e) {}
        setRate(r, "live", when);
      }).catch(function () { /* keep fallback or cached rate */ });
  }

  applyLang();
  if (fromLink) {
    $("sentNote").textContent = t("sent_note"); $("sentNote").hidden = false;
    setTimeout(function () { $("result").scrollIntoView({ behavior: "smooth", block: "center" }); }, 300);
    var leave = function (e) {
      if (!fromLink || (e.type === "click" && !e.target.closest(".karat,.unit-switch button,.stepper button,#resetRate"))) return;
      var mine = JSON.parse(ownState); S.myRate = mine.myRate || null;
      fromLink = false; linkRate = null; $("sentNote").hidden = true;
    };
    document.addEventListener("input", leave, true); document.addEventListener("click", leave, true);
  }
  loadRate();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {});
})();
